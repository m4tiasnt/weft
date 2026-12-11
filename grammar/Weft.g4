grammar Weft;

// ==================== Parser Rules ====================

program
    : STORY ID LBRACE scene* RBRACE EOF
    ;

scene
    : SCENE ID block
    ;

block
    : LBRACE statement* RBRACE
    ;

statement
    : showStmt
    | askStmt
    | setStmt
    | addStmt
    | removeStmt
    | choiceStmt
    | ifStmt
    | gotoStmt
    | endStmt
    ;

showStmt
    : SHOW expr SEMI
    ;

askStmt
    : ASK ID STRING? SEMI
    ;

setStmt
    : SET ID ASSIGN expr SEMI
    ;

addStmt
    : ADD expr TO ID SEMI
    ;

removeStmt
    : REMOVE expr FROM ID SEMI
    ;

choiceStmt
    : CHOICE STRING? LBRACE choiceOption+ RBRACE
    ;

choiceOption
    : expr (IF condition)? ARROW (ID SEMI | block)
    ;

ifStmt
    : IF condition GOTO ID SEMI                                                  # IfGoto
    | IF condition block (ELSE (ifStmt | block))?                                # IfBlock
    ;

gotoStmt
    : GOTO ID SEMI
    ;

endStmt
    : END SEMI
    ;

condition
    : NOT condition                                                              # NotCond
    | condition AND condition                                                    # AndCond
    | condition OR condition                                                     # OrCond
    | LPAREN condition RPAREN                                                    # ParenCond
    | expr compOp expr                                                           # CompareCond
    | expr                                                                       # TruthyCond
    ;

compOp
    : EQ | NEQ | LT | LTE | GT | GTE | HAS
    ;

expr
    : MINUS expr                                                                 # UnaryMinusExpr
    | expr op=(STAR | SLASH | MOD) expr                                          # MulDivExpr
    | expr op=(PLUS | MINUS) expr                                                # AddSubExpr
    | LPAREN expr RPAREN                                                         # ParenExpr
    | LBRACK (expr (COMMA expr)*)? RBRACK                                        # ListExpr
    | ID LPAREN (expr (COMMA expr)*)? RPAREN                                     # CallExpr
    | NUMBER                                                                     # NumberExpr
    | STRING                                                                     # StringExpr
    | BOOL                                                                       # BoolExpr
    | ID                                                                         # VarExpr
    ;

// ==================== Lexer Rules ====================

STORY       : 'story' ;
SCENE       : 'scene' ;
SHOW        : 'show' ;
ASK         : 'ask' ;
SET         : 'set' ;
ADD         : 'add' ;
TO          : 'to' ;
REMOVE      : 'remove' ;
FROM        : 'from' ;
CHOICE      : 'choice' ;
IF          : 'if' ;
ELSE        : 'else' ;
GOTO        : 'goto' ;
END         : 'end' ;
AND         : 'and' ;
OR          : 'or' ;
NOT         : 'not' ;
HAS         : 'has' ;
BOOL        : 'true' | 'false' ;

ARROW       : '->' ;
EQ          : '==' ;
NEQ         : '!=' ;
LTE         : '<=' ;
GTE         : '>=' ;
LT          : '<' ;
GT          : '>' ;
ASSIGN      : '=' ;

PLUS        : '+' ;
MINUS       : '-' ;
STAR        : '*' ;
SLASH       : '/' ;
MOD         : '%' ;

LBRACE      : '{' ;
RBRACE      : '}' ;
LPAREN      : '(' ;
RPAREN      : ')' ;
LBRACK      : '[' ;
RBRACK      : ']' ;
COMMA       : ',' ;
SEMI        : ';' ;

NUMBER      : [0-9]+ ('.' [0-9]+)? ;
STRING      : '"' ( '\\' . | ~["\\\r\n] )* '"' ;
ID          : [a-zA-Z_][a-zA-Z0-9_]* ;

LINE_COMMENT  : '//' ~[\r\n]* -> skip ;
BLOCK_COMMENT : '/*' .*? '*/' -> skip ;
WS            : [ \t\r\n]+ -> skip ;
