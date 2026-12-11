import antlr4, { CharStreams, CommonTokenStream } from 'antlr4';
import WeftLexer from './generated/WeftLexer.js';
import WeftParser from './generated/WeftParser.js';
import { buildAst } from './ast.js';

class CollectingErrorListener extends antlr4.error.ErrorListener {
  constructor(phase, bucket) {
    super();
    this.phase = phase;
    this.bucket = bucket;
  }

  syntaxError(_recognizer, _offendingSymbol, line, column, msg) {
    this.bucket.push({
      severity: 'error',
      phase: this.phase,
      line,
      column: column + 1,
      message: msg,
    });
  }
}

export function tokenize(source) {
  const errors = [];
  const inputStream = CharStreams.fromString(source);
  const lexer = new WeftLexer(inputStream);
  lexer.removeErrorListeners();
  lexer.addErrorListener(new CollectingErrorListener('lexer', errors));

  const rawTokens = lexer.getAllTokens();
  const tokens = rawTokens.map((t) => ({
    type: WeftLexer.symbolicNames[t.type] || `TOKEN_${t.type}`,
    text: t.text,
    line: t.line,
    column: t.column + 1,
  }));

  return { tokens, errors };
}

export function parse(source) {
  const errors = [];
  const inputStream = CharStreams.fromString(source);
  const lexer = new WeftLexer(inputStream);
  lexer.removeErrorListeners();
  lexer.addErrorListener(new CollectingErrorListener('lexer', errors));

  const tokenStream = new CommonTokenStream(lexer);
  const parser = new WeftParser(tokenStream);
  parser.removeErrorListeners();
  parser.addErrorListener(new CollectingErrorListener('parser', errors));

  const tree = parser.program();
  const parseTreeString = tree.toStringTree(parser.ruleNames);

  if (errors.length > 0) {
    return { ast: null, parseTreeString, errors };
  }

  const ast = buildAst(tree);
  return { ast, parseTreeString, errors };
}
