import WeftVisitor from './generated/WeftVisitor.js';

function loc(ctx) {
  const start = ctx.start;
  return {
    line: start ? start.line : 1,
    column: start ? start.column + 1 : 1,
  };
}

export function unescapeString(raw) {
  const inner = raw.slice(1, -1);
  return inner.replace(/\\(.)/g, (_, ch) => {
    switch (ch) {
      case 'n': return '\n';
      case 't': return '\t';
      case 'r': return '\r';
      case '"': return '"';
      case '\\': return '\\';
      default: return ch;
    }
  });
}

export class AstBuilder extends WeftVisitor {
  visitProgram(ctx) {
    return {
      type: 'Story',
      name: ctx.ID().getText(),
      scenes: ctx.scene().map((s) => this.visit(s)),
      loc: loc(ctx),
    };
  }

  visitScene(ctx) {
    return {
      type: 'Scene',
      name: ctx.ID().getText(),
      body: this.visit(ctx.block()),
      loc: loc(ctx),
    };
  }

  visitBlock(ctx) {
    return ctx.statement().map((st) => this.visit(st));
  }

  visitStatement(ctx) {
    return this.visit(ctx.getChild(0));
  }

  visitShowStmt(ctx) {
    return {
      type: 'Show',
      expr: this.visit(ctx.expr()),
      loc: loc(ctx),
    };
  }

  visitAskStmt(ctx) {
    const promptToken = ctx.STRING();
    return {
      type: 'Ask',
      variable: ctx.ID().getText(),
      prompt: promptToken ? unescapeString(promptToken.getText()) : null,
      loc: loc(ctx),
    };
  }

  visitSetStmt(ctx) {
    return {
      type: 'Set',
      variable: ctx.ID().getText(),
      expr: this.visit(ctx.expr()),
      loc: loc(ctx),
    };
  }

  visitAddStmt(ctx) {
    return {
      type: 'Add',
      variable: ctx.ID().getText(),
      expr: this.visit(ctx.expr()),
      loc: loc(ctx),
    };
  }

  visitRemoveStmt(ctx) {
    return {
      type: 'Remove',
      variable: ctx.ID().getText(),
      expr: this.visit(ctx.expr()),
      loc: loc(ctx),
    };
  }

  visitChoiceStmt(ctx) {
    const promptToken = ctx.STRING();
    return {
      type: 'Choice',
      prompt: promptToken ? unescapeString(promptToken.getText()) : null,
      options: ctx.choiceOption().map((opt) => this.visit(opt)),
      loc: loc(ctx),
    };
  }

  visitChoiceOption(ctx) {
    const targetId = ctx.ID();
    return {
      type: 'ChoiceOption',
      label: this.visit(ctx.expr()),
      condition: ctx.condition() ? this.visit(ctx.condition()) : null,
      target: targetId ? targetId.getText() : null,
      body: ctx.block() ? this.visit(ctx.block()) : null,
      loc: loc(ctx),
    };
  }

  visitIfGoto(ctx) {
    return {
      type: 'IfGoto',
      condition: this.visit(ctx.condition()),
      target: ctx.ID().getText(),
      loc: loc(ctx),
    };
  }

  visitIfBlock(ctx) {
    const blocks = ctx.block();
    let alternate = null;
    if (ctx.ifStmt()) {
      alternate = [this.visit(ctx.ifStmt())];
    } else if (blocks.length > 1) {
      alternate = this.visit(blocks[1]);
    }
    return {
      type: 'IfBlock',
      condition: this.visit(ctx.condition()),
      consequent: this.visit(blocks[0]),
      alternate,
      loc: loc(ctx),
    };
  }

  visitGotoStmt(ctx) {
    return {
      type: 'Goto',
      target: ctx.ID().getText(),
      loc: loc(ctx),
    };
  }

  visitEndStmt(ctx) {
    return {
      type: 'End',
      loc: loc(ctx),
    };
  }

  visitOrCond(ctx) {
    return {
      type: 'Logical',
      op: 'or',
      left: this.visit(ctx.condition(0)),
      right: this.visit(ctx.condition(1)),
      loc: loc(ctx),
    };
  }

  visitAndCond(ctx) {
    return {
      type: 'Logical',
      op: 'and',
      left: this.visit(ctx.condition(0)),
      right: this.visit(ctx.condition(1)),
      loc: loc(ctx),
    };
  }

  visitNotCond(ctx) {
    return {
      type: 'Not',
      operand: this.visit(ctx.condition()),
      loc: loc(ctx),
    };
  }

  visitParenCond(ctx) {
    return this.visit(ctx.condition());
  }

  visitCompareCond(ctx) {
    return {
      type: 'Compare',
      op: ctx.compOp().getText(),
      left: this.visit(ctx.expr(0)),
      right: this.visit(ctx.expr(1)),
      loc: loc(ctx),
    };
  }

  visitTruthyCond(ctx) {
    return {
      type: 'Truthy',
      expr: this.visit(ctx.expr()),
      loc: loc(ctx),
    };
  }

  visitMulDivExpr(ctx) {
    return {
      type: 'Binary',
      op: ctx.op.text,
      left: this.visit(ctx.expr(0)),
      right: this.visit(ctx.expr(1)),
      loc: loc(ctx),
    };
  }

  visitAddSubExpr(ctx) {
    return {
      type: 'Binary',
      op: ctx.op.text,
      left: this.visit(ctx.expr(0)),
      right: this.visit(ctx.expr(1)),
      loc: loc(ctx),
    };
  }

  visitUnaryMinusExpr(ctx) {
    return {
      type: 'Unary',
      op: '-',
      operand: this.visit(ctx.expr()),
      loc: loc(ctx),
    };
  }

  visitParenExpr(ctx) {
    return this.visit(ctx.expr());
  }

  visitListExpr(ctx) {
    return {
      type: 'List',
      elements: ctx.expr().map((e) => this.visit(e)),
      loc: loc(ctx),
    };
  }

  visitCallExpr(ctx) {
    return {
      type: 'Call',
      callee: ctx.ID().getText(),
      args: ctx.expr().map((e) => this.visit(e)),
      loc: loc(ctx),
    };
  }

  visitNumberExpr(ctx) {
    return {
      type: 'Number',
      value: Number(ctx.NUMBER().getText()),
      loc: loc(ctx),
    };
  }

  visitStringExpr(ctx) {
    return {
      type: 'String',
      value: unescapeString(ctx.STRING().getText()),
      loc: loc(ctx),
    };
  }

  visitBoolExpr(ctx) {
    return {
      type: 'Boolean',
      value: ctx.BOOL().getText() === 'true',
      loc: loc(ctx),
    };
  }

  visitVarExpr(ctx) {
    return {
      type: 'Var',
      name: ctx.ID().getText(),
      loc: loc(ctx),
    };
  }
}

export function buildAst(tree) {
  const builder = new AstBuilder();
  return builder.visit(tree);
}
