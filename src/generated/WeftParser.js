// Generated from grammar/Weft.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';
import WeftVisitor from './WeftVisitor.js';

const serializedATN = [4,1,46,224,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,4,7,
4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,12,
2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,1,0,1,0,1,0,1,0,5,0,39,8,0,10,0,
12,0,42,9,0,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,2,1,2,5,2,53,8,2,10,2,12,2,56,
9,2,1,2,1,2,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,1,3,3,3,69,8,3,1,4,1,4,1,4,1,
4,1,5,1,5,1,5,3,5,78,8,5,1,5,1,5,1,6,1,6,1,6,1,6,1,6,1,6,1,7,1,7,1,7,1,7,
1,7,1,7,1,8,1,8,1,8,1,8,1,8,1,8,1,9,1,9,3,9,102,8,9,1,9,1,9,4,9,106,8,9,
11,9,12,9,107,1,9,1,9,1,10,1,10,1,10,3,10,115,8,10,1,10,1,10,1,10,1,10,3,
10,121,8,10,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,1,11,
3,11,135,8,11,3,11,137,8,11,3,11,139,8,11,1,12,1,12,1,12,1,12,1,13,1,13,
1,13,1,14,1,14,1,14,1,14,1,14,1,14,1,14,1,14,1,14,1,14,1,14,1,14,3,14,160,
8,14,1,14,1,14,1,14,1,14,1,14,1,14,5,14,168,8,14,10,14,12,14,171,9,14,1,
15,1,15,1,16,1,16,1,16,1,16,1,16,1,16,1,16,1,16,1,16,1,16,1,16,5,16,186,
8,16,10,16,12,16,189,9,16,3,16,191,8,16,1,16,1,16,1,16,1,16,1,16,1,16,5,
16,199,8,16,10,16,12,16,202,9,16,3,16,204,8,16,1,16,1,16,1,16,1,16,1,16,
3,16,211,8,16,1,16,1,16,1,16,1,16,1,16,1,16,5,16,219,8,16,10,16,12,16,222,
9,16,1,16,0,2,28,32,17,0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,0,3,
2,0,18,18,21,26,1,0,30,32,1,0,28,29,242,0,34,1,0,0,0,2,46,1,0,0,0,4,50,1,
0,0,0,6,68,1,0,0,0,8,70,1,0,0,0,10,74,1,0,0,0,12,81,1,0,0,0,14,87,1,0,0,
0,16,93,1,0,0,0,18,99,1,0,0,0,20,111,1,0,0,0,22,138,1,0,0,0,24,140,1,0,0,
0,26,144,1,0,0,0,28,159,1,0,0,0,30,172,1,0,0,0,32,210,1,0,0,0,34,35,5,1,
0,0,35,36,5,43,0,0,36,40,5,33,0,0,37,39,3,2,1,0,38,37,1,0,0,0,39,42,1,0,
0,0,40,38,1,0,0,0,40,41,1,0,0,0,41,43,1,0,0,0,42,40,1,0,0,0,43,44,5,34,0,
0,44,45,5,0,0,1,45,1,1,0,0,0,46,47,5,2,0,0,47,48,5,43,0,0,48,49,3,4,2,0,
49,3,1,0,0,0,50,54,5,33,0,0,51,53,3,6,3,0,52,51,1,0,0,0,53,56,1,0,0,0,54,
52,1,0,0,0,54,55,1,0,0,0,55,57,1,0,0,0,56,54,1,0,0,0,57,58,5,34,0,0,58,5,
1,0,0,0,59,69,3,8,4,0,60,69,3,10,5,0,61,69,3,12,6,0,62,69,3,14,7,0,63,69,
3,16,8,0,64,69,3,18,9,0,65,69,3,22,11,0,66,69,3,24,12,0,67,69,3,26,13,0,
68,59,1,0,0,0,68,60,1,0,0,0,68,61,1,0,0,0,68,62,1,0,0,0,68,63,1,0,0,0,68,
64,1,0,0,0,68,65,1,0,0,0,68,66,1,0,0,0,68,67,1,0,0,0,69,7,1,0,0,0,70,71,
5,3,0,0,71,72,3,32,16,0,72,73,5,40,0,0,73,9,1,0,0,0,74,75,5,4,0,0,75,77,
5,43,0,0,76,78,5,42,0,0,77,76,1,0,0,0,77,78,1,0,0,0,78,79,1,0,0,0,79,80,
5,40,0,0,80,11,1,0,0,0,81,82,5,5,0,0,82,83,5,43,0,0,83,84,5,27,0,0,84,85,
3,32,16,0,85,86,5,40,0,0,86,13,1,0,0,0,87,88,5,6,0,0,88,89,3,32,16,0,89,
90,5,7,0,0,90,91,5,43,0,0,91,92,5,40,0,0,92,15,1,0,0,0,93,94,5,8,0,0,94,
95,3,32,16,0,95,96,5,9,0,0,96,97,5,43,0,0,97,98,5,40,0,0,98,17,1,0,0,0,99,
101,5,10,0,0,100,102,5,42,0,0,101,100,1,0,0,0,101,102,1,0,0,0,102,103,1,
0,0,0,103,105,5,33,0,0,104,106,3,20,10,0,105,104,1,0,0,0,106,107,1,0,0,0,
107,105,1,0,0,0,107,108,1,0,0,0,108,109,1,0,0,0,109,110,5,34,0,0,110,19,
1,0,0,0,111,114,3,32,16,0,112,113,5,11,0,0,113,115,3,28,14,0,114,112,1,0,
0,0,114,115,1,0,0,0,115,116,1,0,0,0,116,120,5,20,0,0,117,118,5,43,0,0,118,
121,5,40,0,0,119,121,3,4,2,0,120,117,1,0,0,0,120,119,1,0,0,0,121,21,1,0,
0,0,122,123,5,11,0,0,123,124,3,28,14,0,124,125,5,13,0,0,125,126,5,43,0,0,
126,127,5,40,0,0,127,139,1,0,0,0,128,129,5,11,0,0,129,130,3,28,14,0,130,
136,3,4,2,0,131,134,5,12,0,0,132,135,3,22,11,0,133,135,3,4,2,0,134,132,1,
0,0,0,134,133,1,0,0,0,135,137,1,0,0,0,136,131,1,0,0,0,136,137,1,0,0,0,137,
139,1,0,0,0,138,122,1,0,0,0,138,128,1,0,0,0,139,23,1,0,0,0,140,141,5,13,
0,0,141,142,5,43,0,0,142,143,5,40,0,0,143,25,1,0,0,0,144,145,5,14,0,0,145,
146,5,40,0,0,146,27,1,0,0,0,147,148,6,14,-1,0,148,149,5,17,0,0,149,160,3,
28,14,6,150,151,5,35,0,0,151,152,3,28,14,0,152,153,5,36,0,0,153,160,1,0,
0,0,154,155,3,32,16,0,155,156,3,30,15,0,156,157,3,32,16,0,157,160,1,0,0,
0,158,160,3,32,16,0,159,147,1,0,0,0,159,150,1,0,0,0,159,154,1,0,0,0,159,
158,1,0,0,0,160,169,1,0,0,0,161,162,10,5,0,0,162,163,5,15,0,0,163,168,3,
28,14,6,164,165,10,4,0,0,165,166,5,16,0,0,166,168,3,28,14,5,167,161,1,0,
0,0,167,164,1,0,0,0,168,171,1,0,0,0,169,167,1,0,0,0,169,170,1,0,0,0,170,
29,1,0,0,0,171,169,1,0,0,0,172,173,7,0,0,0,173,31,1,0,0,0,174,175,6,16,-1,
0,175,176,5,29,0,0,176,211,3,32,16,10,177,178,5,35,0,0,178,179,3,32,16,0,
179,180,5,36,0,0,180,211,1,0,0,0,181,190,5,37,0,0,182,187,3,32,16,0,183,
184,5,39,0,0,184,186,3,32,16,0,185,183,1,0,0,0,186,189,1,0,0,0,187,185,1,
0,0,0,187,188,1,0,0,0,188,191,1,0,0,0,189,187,1,0,0,0,190,182,1,0,0,0,190,
191,1,0,0,0,191,192,1,0,0,0,192,211,5,38,0,0,193,194,5,43,0,0,194,203,5,
35,0,0,195,200,3,32,16,0,196,197,5,39,0,0,197,199,3,32,16,0,198,196,1,0,
0,0,199,202,1,0,0,0,200,198,1,0,0,0,200,201,1,0,0,0,201,204,1,0,0,0,202,
200,1,0,0,0,203,195,1,0,0,0,203,204,1,0,0,0,204,205,1,0,0,0,205,211,5,36,
0,0,206,211,5,41,0,0,207,211,5,42,0,0,208,211,5,19,0,0,209,211,5,43,0,0,
210,174,1,0,0,0,210,177,1,0,0,0,210,181,1,0,0,0,210,193,1,0,0,0,210,206,
1,0,0,0,210,207,1,0,0,0,210,208,1,0,0,0,210,209,1,0,0,0,211,220,1,0,0,0,
212,213,10,9,0,0,213,214,7,1,0,0,214,219,3,32,16,10,215,216,10,8,0,0,216,
217,7,2,0,0,217,219,3,32,16,9,218,212,1,0,0,0,218,215,1,0,0,0,219,222,1,
0,0,0,220,218,1,0,0,0,220,221,1,0,0,0,221,33,1,0,0,0,222,220,1,0,0,0,21,
40,54,68,77,101,107,114,120,134,136,138,159,167,169,187,190,200,203,210,
218,220];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

const sharedContextCache = new antlr4.atn.PredictionContextCache();

export default class WeftParser extends antlr4.Parser {

    static grammarFileName = "Weft.g4";
    static literalNames = [ null, "'story'", "'scene'", "'show'", "'ask'", 
                            "'set'", "'add'", "'to'", "'remove'", "'from'", 
                            "'choice'", "'if'", "'else'", "'goto'", "'end'", 
                            "'and'", "'or'", "'not'", "'has'", null, "'->'", 
                            "'=='", "'!='", "'<='", "'>='", "'<'", "'>'", 
                            "'='", "'+'", "'-'", "'*'", "'/'", "'%'", "'{'", 
                            "'}'", "'('", "')'", "'['", "']'", "','", "';'" ];
    static symbolicNames = [ null, "STORY", "SCENE", "SHOW", "ASK", "SET", 
                             "ADD", "TO", "REMOVE", "FROM", "CHOICE", "IF", 
                             "ELSE", "GOTO", "END", "AND", "OR", "NOT", 
                             "HAS", "BOOL", "ARROW", "EQ", "NEQ", "LTE", 
                             "GTE", "LT", "GT", "ASSIGN", "PLUS", "MINUS", 
                             "STAR", "SLASH", "MOD", "LBRACE", "RBRACE", 
                             "LPAREN", "RPAREN", "LBRACK", "RBRACK", "COMMA", 
                             "SEMI", "NUMBER", "STRING", "ID", "LINE_COMMENT", 
                             "BLOCK_COMMENT", "WS" ];
    static ruleNames = [ "program", "scene", "block", "statement", "showStmt", 
                         "askStmt", "setStmt", "addStmt", "removeStmt", 
                         "choiceStmt", "choiceOption", "ifStmt", "gotoStmt", 
                         "endStmt", "condition", "compOp", "expr" ];

    constructor(input) {
        super(input);
        this._interp = new antlr4.atn.ParserATNSimulator(this, atn, decisionsToDFA, sharedContextCache);
        this.ruleNames = WeftParser.ruleNames;
        this.literalNames = WeftParser.literalNames;
        this.symbolicNames = WeftParser.symbolicNames;
    }

    sempred(localctx, ruleIndex, predIndex) {
    	switch(ruleIndex) {
    	case 14:
    	    		return this.condition_sempred(localctx, predIndex);
    	case 16:
    	    		return this.expr_sempred(localctx, predIndex);
        default:
            throw "No predicate with index:" + ruleIndex;
       }
    }

    condition_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 0:
    			return this.precpred(this._ctx, 5);
    		case 1:
    			return this.precpred(this._ctx, 4);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };

    expr_sempred(localctx, predIndex) {
    	switch(predIndex) {
    		case 2:
    			return this.precpred(this._ctx, 9);
    		case 3:
    			return this.precpred(this._ctx, 8);
    		default:
    			throw "No predicate with index:" + predIndex;
    	}
    };




	program() {
	    let localctx = new ProgramContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 0, WeftParser.RULE_program);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 34;
	        this.match(WeftParser.STORY);
	        this.state = 35;
	        this.match(WeftParser.ID);
	        this.state = 36;
	        this.match(WeftParser.LBRACE);
	        this.state = 40;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while(_la===2) {
	            this.state = 37;
	            this.scene();
	            this.state = 42;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 43;
	        this.match(WeftParser.RBRACE);
	        this.state = 44;
	        this.match(WeftParser.EOF);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	scene() {
	    let localctx = new SceneContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 2, WeftParser.RULE_scene);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 46;
	        this.match(WeftParser.SCENE);
	        this.state = 47;
	        this.match(WeftParser.ID);
	        this.state = 48;
	        this.block();
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	block() {
	    let localctx = new BlockContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 4, WeftParser.RULE_block);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 50;
	        this.match(WeftParser.LBRACE);
	        this.state = 54;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        while((((_la) & ~0x1f) === 0 && ((1 << _la) & 28024) !== 0)) {
	            this.state = 51;
	            this.statement();
	            this.state = 56;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        }
	        this.state = 57;
	        this.match(WeftParser.RBRACE);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	statement() {
	    let localctx = new StatementContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 6, WeftParser.RULE_statement);
	    try {
	        this.state = 68;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 3:
	            this.enterOuterAlt(localctx, 1);
	            this.state = 59;
	            this.showStmt();
	            break;
	        case 4:
	            this.enterOuterAlt(localctx, 2);
	            this.state = 60;
	            this.askStmt();
	            break;
	        case 5:
	            this.enterOuterAlt(localctx, 3);
	            this.state = 61;
	            this.setStmt();
	            break;
	        case 6:
	            this.enterOuterAlt(localctx, 4);
	            this.state = 62;
	            this.addStmt();
	            break;
	        case 8:
	            this.enterOuterAlt(localctx, 5);
	            this.state = 63;
	            this.removeStmt();
	            break;
	        case 10:
	            this.enterOuterAlt(localctx, 6);
	            this.state = 64;
	            this.choiceStmt();
	            break;
	        case 11:
	            this.enterOuterAlt(localctx, 7);
	            this.state = 65;
	            this.ifStmt();
	            break;
	        case 13:
	            this.enterOuterAlt(localctx, 8);
	            this.state = 66;
	            this.gotoStmt();
	            break;
	        case 14:
	            this.enterOuterAlt(localctx, 9);
	            this.state = 67;
	            this.endStmt();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	showStmt() {
	    let localctx = new ShowStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 8, WeftParser.RULE_showStmt);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 70;
	        this.match(WeftParser.SHOW);
	        this.state = 71;
	        this.expr(0);
	        this.state = 72;
	        this.match(WeftParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	askStmt() {
	    let localctx = new AskStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 10, WeftParser.RULE_askStmt);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 74;
	        this.match(WeftParser.ASK);
	        this.state = 75;
	        this.match(WeftParser.ID);
	        this.state = 77;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===42) {
	            this.state = 76;
	            this.match(WeftParser.STRING);
	        }

	        this.state = 79;
	        this.match(WeftParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	setStmt() {
	    let localctx = new SetStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 12, WeftParser.RULE_setStmt);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 81;
	        this.match(WeftParser.SET);
	        this.state = 82;
	        this.match(WeftParser.ID);
	        this.state = 83;
	        this.match(WeftParser.ASSIGN);
	        this.state = 84;
	        this.expr(0);
	        this.state = 85;
	        this.match(WeftParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	addStmt() {
	    let localctx = new AddStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 14, WeftParser.RULE_addStmt);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 87;
	        this.match(WeftParser.ADD);
	        this.state = 88;
	        this.expr(0);
	        this.state = 89;
	        this.match(WeftParser.TO);
	        this.state = 90;
	        this.match(WeftParser.ID);
	        this.state = 91;
	        this.match(WeftParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	removeStmt() {
	    let localctx = new RemoveStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 16, WeftParser.RULE_removeStmt);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 93;
	        this.match(WeftParser.REMOVE);
	        this.state = 94;
	        this.expr(0);
	        this.state = 95;
	        this.match(WeftParser.FROM);
	        this.state = 96;
	        this.match(WeftParser.ID);
	        this.state = 97;
	        this.match(WeftParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	choiceStmt() {
	    let localctx = new ChoiceStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 18, WeftParser.RULE_choiceStmt);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 99;
	        this.match(WeftParser.CHOICE);
	        this.state = 101;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===42) {
	            this.state = 100;
	            this.match(WeftParser.STRING);
	        }

	        this.state = 103;
	        this.match(WeftParser.LBRACE);
	        this.state = 105; 
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        do {
	            this.state = 104;
	            this.choiceOption();
	            this.state = 107; 
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	        } while(((((_la - 19)) & ~0x1f) === 0 && ((1 << (_la - 19)) & 29688833) !== 0));
	        this.state = 109;
	        this.match(WeftParser.RBRACE);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	choiceOption() {
	    let localctx = new ChoiceOptionContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 20, WeftParser.RULE_choiceOption);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 111;
	        this.expr(0);
	        this.state = 114;
	        this._errHandler.sync(this);
	        _la = this._input.LA(1);
	        if(_la===11) {
	            this.state = 112;
	            this.match(WeftParser.IF);
	            this.state = 113;
	            this.condition(0);
	        }

	        this.state = 116;
	        this.match(WeftParser.ARROW);
	        this.state = 120;
	        this._errHandler.sync(this);
	        switch(this._input.LA(1)) {
	        case 43:
	            this.state = 117;
	            this.match(WeftParser.ID);
	            this.state = 118;
	            this.match(WeftParser.SEMI);
	            break;
	        case 33:
	            this.state = 119;
	            this.block();
	            break;
	        default:
	            throw new antlr4.error.NoViableAltException(this);
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	ifStmt() {
	    let localctx = new IfStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 22, WeftParser.RULE_ifStmt);
	    var _la = 0;
	    try {
	        this.state = 138;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,10,this._ctx);
	        switch(la_) {
	        case 1:
	            localctx = new IfGotoContext(this, localctx);
	            this.enterOuterAlt(localctx, 1);
	            this.state = 122;
	            this.match(WeftParser.IF);
	            this.state = 123;
	            this.condition(0);
	            this.state = 124;
	            this.match(WeftParser.GOTO);
	            this.state = 125;
	            this.match(WeftParser.ID);
	            this.state = 126;
	            this.match(WeftParser.SEMI);
	            break;

	        case 2:
	            localctx = new IfBlockContext(this, localctx);
	            this.enterOuterAlt(localctx, 2);
	            this.state = 128;
	            this.match(WeftParser.IF);
	            this.state = 129;
	            this.condition(0);
	            this.state = 130;
	            this.block();
	            this.state = 136;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(_la===12) {
	                this.state = 131;
	                this.match(WeftParser.ELSE);
	                this.state = 134;
	                this._errHandler.sync(this);
	                switch(this._input.LA(1)) {
	                case 11:
	                    this.state = 132;
	                    this.ifStmt();
	                    break;
	                case 33:
	                    this.state = 133;
	                    this.block();
	                    break;
	                default:
	                    throw new antlr4.error.NoViableAltException(this);
	                }
	            }

	            break;

	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	gotoStmt() {
	    let localctx = new GotoStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 24, WeftParser.RULE_gotoStmt);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 140;
	        this.match(WeftParser.GOTO);
	        this.state = 141;
	        this.match(WeftParser.ID);
	        this.state = 142;
	        this.match(WeftParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}



	endStmt() {
	    let localctx = new EndStmtContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 26, WeftParser.RULE_endStmt);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 144;
	        this.match(WeftParser.END);
	        this.state = 145;
	        this.match(WeftParser.SEMI);
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	condition(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new ConditionContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 28;
	    this.enterRecursionRule(localctx, 28, WeftParser.RULE_condition, _p);
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 159;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,11,this._ctx);
	        switch(la_) {
	        case 1:
	            localctx = new NotCondContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;

	            this.state = 148;
	            this.match(WeftParser.NOT);
	            this.state = 149;
	            this.condition(6);
	            break;

	        case 2:
	            localctx = new ParenCondContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 150;
	            this.match(WeftParser.LPAREN);
	            this.state = 151;
	            this.condition(0);
	            this.state = 152;
	            this.match(WeftParser.RPAREN);
	            break;

	        case 3:
	            localctx = new CompareCondContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 154;
	            this.expr(0);
	            this.state = 155;
	            this.compOp();
	            this.state = 156;
	            this.expr(0);
	            break;

	        case 4:
	            localctx = new TruthyCondContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 158;
	            this.expr(0);
	            break;

	        }
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 169;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,13,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                this.state = 167;
	                this._errHandler.sync(this);
	                var la_ = this._interp.adaptivePredict(this._input,12,this._ctx);
	                switch(la_) {
	                case 1:
	                    localctx = new AndCondContext(this, new ConditionContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, WeftParser.RULE_condition);
	                    this.state = 161;
	                    if (!( this.precpred(this._ctx, 5))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 5)");
	                    }
	                    this.state = 162;
	                    this.match(WeftParser.AND);
	                    this.state = 163;
	                    this.condition(6);
	                    break;

	                case 2:
	                    localctx = new OrCondContext(this, new ConditionContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, WeftParser.RULE_condition);
	                    this.state = 164;
	                    if (!( this.precpred(this._ctx, 4))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 4)");
	                    }
	                    this.state = 165;
	                    this.match(WeftParser.OR);
	                    this.state = 166;
	                    this.condition(5);
	                    break;

	                } 
	            }
	            this.state = 171;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,13,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}



	compOp() {
	    let localctx = new CompOpContext(this, this._ctx, this.state);
	    this.enterRule(localctx, 30, WeftParser.RULE_compOp);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 172;
	        _la = this._input.LA(1);
	        if(!((((_la) & ~0x1f) === 0 && ((1 << _la) & 132382720) !== 0))) {
	        this._errHandler.recoverInline(this);
	        }
	        else {
	        	this._errHandler.reportMatch(this);
	            this.consume();
	        }
	    } catch (re) {
	    	if(re instanceof antlr4.error.RecognitionException) {
		        localctx.exception = re;
		        this._errHandler.reportError(this, re);
		        this._errHandler.recover(this, re);
		    } else {
		    	throw re;
		    }
	    } finally {
	        this.exitRule();
	    }
	    return localctx;
	}


	expr(_p) {
		if(_p===undefined) {
		    _p = 0;
		}
	    const _parentctx = this._ctx;
	    const _parentState = this.state;
	    let localctx = new ExprContext(this, this._ctx, _parentState);
	    let _prevctx = localctx;
	    const _startState = 32;
	    this.enterRecursionRule(localctx, 32, WeftParser.RULE_expr, _p);
	    var _la = 0;
	    try {
	        this.enterOuterAlt(localctx, 1);
	        this.state = 210;
	        this._errHandler.sync(this);
	        var la_ = this._interp.adaptivePredict(this._input,18,this._ctx);
	        switch(la_) {
	        case 1:
	            localctx = new UnaryMinusExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;

	            this.state = 175;
	            this.match(WeftParser.MINUS);
	            this.state = 176;
	            this.expr(10);
	            break;

	        case 2:
	            localctx = new ParenExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 177;
	            this.match(WeftParser.LPAREN);
	            this.state = 178;
	            this.expr(0);
	            this.state = 179;
	            this.match(WeftParser.RPAREN);
	            break;

	        case 3:
	            localctx = new ListExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 181;
	            this.match(WeftParser.LBRACK);
	            this.state = 190;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(((((_la - 19)) & ~0x1f) === 0 && ((1 << (_la - 19)) & 29688833) !== 0)) {
	                this.state = 182;
	                this.expr(0);
	                this.state = 187;
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	                while(_la===39) {
	                    this.state = 183;
	                    this.match(WeftParser.COMMA);
	                    this.state = 184;
	                    this.expr(0);
	                    this.state = 189;
	                    this._errHandler.sync(this);
	                    _la = this._input.LA(1);
	                }
	            }

	            this.state = 192;
	            this.match(WeftParser.RBRACK);
	            break;

	        case 4:
	            localctx = new CallExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 193;
	            this.match(WeftParser.ID);
	            this.state = 194;
	            this.match(WeftParser.LPAREN);
	            this.state = 203;
	            this._errHandler.sync(this);
	            _la = this._input.LA(1);
	            if(((((_la - 19)) & ~0x1f) === 0 && ((1 << (_la - 19)) & 29688833) !== 0)) {
	                this.state = 195;
	                this.expr(0);
	                this.state = 200;
	                this._errHandler.sync(this);
	                _la = this._input.LA(1);
	                while(_la===39) {
	                    this.state = 196;
	                    this.match(WeftParser.COMMA);
	                    this.state = 197;
	                    this.expr(0);
	                    this.state = 202;
	                    this._errHandler.sync(this);
	                    _la = this._input.LA(1);
	                }
	            }

	            this.state = 205;
	            this.match(WeftParser.RPAREN);
	            break;

	        case 5:
	            localctx = new NumberExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 206;
	            this.match(WeftParser.NUMBER);
	            break;

	        case 6:
	            localctx = new StringExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 207;
	            this.match(WeftParser.STRING);
	            break;

	        case 7:
	            localctx = new BoolExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 208;
	            this.match(WeftParser.BOOL);
	            break;

	        case 8:
	            localctx = new VarExprContext(this, localctx);
	            this._ctx = localctx;
	            _prevctx = localctx;
	            this.state = 209;
	            this.match(WeftParser.ID);
	            break;

	        }
	        this._ctx.stop = this._input.LT(-1);
	        this.state = 220;
	        this._errHandler.sync(this);
	        var _alt = this._interp.adaptivePredict(this._input,20,this._ctx)
	        while(_alt!=2 && _alt!=antlr4.atn.ATN.INVALID_ALT_NUMBER) {
	            if(_alt===1) {
	                if(this._parseListeners!==null) {
	                    this.triggerExitRuleEvent();
	                }
	                _prevctx = localctx;
	                this.state = 218;
	                this._errHandler.sync(this);
	                var la_ = this._interp.adaptivePredict(this._input,19,this._ctx);
	                switch(la_) {
	                case 1:
	                    localctx = new MulDivExprContext(this, new ExprContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, WeftParser.RULE_expr);
	                    this.state = 212;
	                    if (!( this.precpred(this._ctx, 9))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 9)");
	                    }
	                    this.state = 213;
	                    localctx.op = this._input.LT(1);
	                    _la = this._input.LA(1);
	                    if(!(((((_la - 30)) & ~0x1f) === 0 && ((1 << (_la - 30)) & 7) !== 0))) {
	                        localctx.op = this._errHandler.recoverInline(this);
	                    }
	                    else {
	                    	this._errHandler.reportMatch(this);
	                        this.consume();
	                    }
	                    this.state = 214;
	                    this.expr(10);
	                    break;

	                case 2:
	                    localctx = new AddSubExprContext(this, new ExprContext(this, _parentctx, _parentState));
	                    this.pushNewRecursionContext(localctx, _startState, WeftParser.RULE_expr);
	                    this.state = 215;
	                    if (!( this.precpred(this._ctx, 8))) {
	                        throw new antlr4.error.FailedPredicateException(this, "this.precpred(this._ctx, 8)");
	                    }
	                    this.state = 216;
	                    localctx.op = this._input.LT(1);
	                    _la = this._input.LA(1);
	                    if(!(_la===28 || _la===29)) {
	                        localctx.op = this._errHandler.recoverInline(this);
	                    }
	                    else {
	                    	this._errHandler.reportMatch(this);
	                        this.consume();
	                    }
	                    this.state = 217;
	                    this.expr(9);
	                    break;

	                } 
	            }
	            this.state = 222;
	            this._errHandler.sync(this);
	            _alt = this._interp.adaptivePredict(this._input,20,this._ctx);
	        }

	    } catch( error) {
	        if(error instanceof antlr4.error.RecognitionException) {
		        localctx.exception = error;
		        this._errHandler.reportError(this, error);
		        this._errHandler.recover(this, error);
		    } else {
		    	throw error;
		    }
	    } finally {
	        this.unrollRecursionContexts(_parentctx)
	    }
	    return localctx;
	}


}

WeftParser.EOF = antlr4.Token.EOF;
WeftParser.STORY = 1;
WeftParser.SCENE = 2;
WeftParser.SHOW = 3;
WeftParser.ASK = 4;
WeftParser.SET = 5;
WeftParser.ADD = 6;
WeftParser.TO = 7;
WeftParser.REMOVE = 8;
WeftParser.FROM = 9;
WeftParser.CHOICE = 10;
WeftParser.IF = 11;
WeftParser.ELSE = 12;
WeftParser.GOTO = 13;
WeftParser.END = 14;
WeftParser.AND = 15;
WeftParser.OR = 16;
WeftParser.NOT = 17;
WeftParser.HAS = 18;
WeftParser.BOOL = 19;
WeftParser.ARROW = 20;
WeftParser.EQ = 21;
WeftParser.NEQ = 22;
WeftParser.LTE = 23;
WeftParser.GTE = 24;
WeftParser.LT = 25;
WeftParser.GT = 26;
WeftParser.ASSIGN = 27;
WeftParser.PLUS = 28;
WeftParser.MINUS = 29;
WeftParser.STAR = 30;
WeftParser.SLASH = 31;
WeftParser.MOD = 32;
WeftParser.LBRACE = 33;
WeftParser.RBRACE = 34;
WeftParser.LPAREN = 35;
WeftParser.RPAREN = 36;
WeftParser.LBRACK = 37;
WeftParser.RBRACK = 38;
WeftParser.COMMA = 39;
WeftParser.SEMI = 40;
WeftParser.NUMBER = 41;
WeftParser.STRING = 42;
WeftParser.ID = 43;
WeftParser.LINE_COMMENT = 44;
WeftParser.BLOCK_COMMENT = 45;
WeftParser.WS = 46;

WeftParser.RULE_program = 0;
WeftParser.RULE_scene = 1;
WeftParser.RULE_block = 2;
WeftParser.RULE_statement = 3;
WeftParser.RULE_showStmt = 4;
WeftParser.RULE_askStmt = 5;
WeftParser.RULE_setStmt = 6;
WeftParser.RULE_addStmt = 7;
WeftParser.RULE_removeStmt = 8;
WeftParser.RULE_choiceStmt = 9;
WeftParser.RULE_choiceOption = 10;
WeftParser.RULE_ifStmt = 11;
WeftParser.RULE_gotoStmt = 12;
WeftParser.RULE_endStmt = 13;
WeftParser.RULE_condition = 14;
WeftParser.RULE_compOp = 15;
WeftParser.RULE_expr = 16;

class ProgramContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_program;
    }

	STORY() {
	    return this.getToken(WeftParser.STORY, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	LBRACE() {
	    return this.getToken(WeftParser.LBRACE, 0);
	};

	RBRACE() {
	    return this.getToken(WeftParser.RBRACE, 0);
	};

	EOF() {
	    return this.getToken(WeftParser.EOF, 0);
	};

	scene = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(SceneContext);
	    } else {
	        return this.getTypedRuleContext(SceneContext,i);
	    }
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitProgram(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SceneContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_scene;
    }

	SCENE() {
	    return this.getToken(WeftParser.SCENE, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	block() {
	    return this.getTypedRuleContext(BlockContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitScene(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class BlockContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_block;
    }

	LBRACE() {
	    return this.getToken(WeftParser.LBRACE, 0);
	};

	RBRACE() {
	    return this.getToken(WeftParser.RBRACE, 0);
	};

	statement = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(StatementContext);
	    } else {
	        return this.getTypedRuleContext(StatementContext,i);
	    }
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitBlock(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class StatementContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_statement;
    }

	showStmt() {
	    return this.getTypedRuleContext(ShowStmtContext,0);
	};

	askStmt() {
	    return this.getTypedRuleContext(AskStmtContext,0);
	};

	setStmt() {
	    return this.getTypedRuleContext(SetStmtContext,0);
	};

	addStmt() {
	    return this.getTypedRuleContext(AddStmtContext,0);
	};

	removeStmt() {
	    return this.getTypedRuleContext(RemoveStmtContext,0);
	};

	choiceStmt() {
	    return this.getTypedRuleContext(ChoiceStmtContext,0);
	};

	ifStmt() {
	    return this.getTypedRuleContext(IfStmtContext,0);
	};

	gotoStmt() {
	    return this.getTypedRuleContext(GotoStmtContext,0);
	};

	endStmt() {
	    return this.getTypedRuleContext(EndStmtContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitStatement(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ShowStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_showStmt;
    }

	SHOW() {
	    return this.getToken(WeftParser.SHOW, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitShowStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AskStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_askStmt;
    }

	ASK() {
	    return this.getToken(WeftParser.ASK, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	STRING() {
	    return this.getToken(WeftParser.STRING, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitAskStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class SetStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_setStmt;
    }

	SET() {
	    return this.getToken(WeftParser.SET, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	ASSIGN() {
	    return this.getToken(WeftParser.ASSIGN, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitSetStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class AddStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_addStmt;
    }

	ADD() {
	    return this.getToken(WeftParser.ADD, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	TO() {
	    return this.getToken(WeftParser.TO, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitAddStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class RemoveStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_removeStmt;
    }

	REMOVE() {
	    return this.getToken(WeftParser.REMOVE, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	FROM() {
	    return this.getToken(WeftParser.FROM, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitRemoveStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ChoiceStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_choiceStmt;
    }

	CHOICE() {
	    return this.getToken(WeftParser.CHOICE, 0);
	};

	LBRACE() {
	    return this.getToken(WeftParser.LBRACE, 0);
	};

	RBRACE() {
	    return this.getToken(WeftParser.RBRACE, 0);
	};

	STRING() {
	    return this.getToken(WeftParser.STRING, 0);
	};

	choiceOption = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ChoiceOptionContext);
	    } else {
	        return this.getTypedRuleContext(ChoiceOptionContext,i);
	    }
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitChoiceStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ChoiceOptionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_choiceOption;
    }

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	ARROW() {
	    return this.getToken(WeftParser.ARROW, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	block() {
	    return this.getTypedRuleContext(BlockContext,0);
	};

	IF() {
	    return this.getToken(WeftParser.IF, 0);
	};

	condition() {
	    return this.getTypedRuleContext(ConditionContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitChoiceOption(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class IfStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_ifStmt;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class IfGotoContext extends IfStmtContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	IF() {
	    return this.getToken(WeftParser.IF, 0);
	};

	condition() {
	    return this.getTypedRuleContext(ConditionContext,0);
	};

	GOTO() {
	    return this.getToken(WeftParser.GOTO, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitIfGoto(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.IfGotoContext = IfGotoContext;

class IfBlockContext extends IfStmtContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	IF() {
	    return this.getToken(WeftParser.IF, 0);
	};

	condition() {
	    return this.getTypedRuleContext(ConditionContext,0);
	};

	block = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(BlockContext);
	    } else {
	        return this.getTypedRuleContext(BlockContext,i);
	    }
	};

	ELSE() {
	    return this.getToken(WeftParser.ELSE, 0);
	};

	ifStmt() {
	    return this.getTypedRuleContext(IfStmtContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitIfBlock(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.IfBlockContext = IfBlockContext;

class GotoStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_gotoStmt;
    }

	GOTO() {
	    return this.getToken(WeftParser.GOTO, 0);
	};

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitGotoStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class EndStmtContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_endStmt;
    }

	END() {
	    return this.getToken(WeftParser.END, 0);
	};

	SEMI() {
	    return this.getToken(WeftParser.SEMI, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitEndStmt(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ConditionContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_condition;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class TruthyCondContext extends ConditionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitTruthyCond(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.TruthyCondContext = TruthyCondContext;

class OrCondContext extends ConditionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	condition = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ConditionContext);
	    } else {
	        return this.getTypedRuleContext(ConditionContext,i);
	    }
	};

	OR() {
	    return this.getToken(WeftParser.OR, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitOrCond(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.OrCondContext = OrCondContext;

class AndCondContext extends ConditionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	condition = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ConditionContext);
	    } else {
	        return this.getTypedRuleContext(ConditionContext,i);
	    }
	};

	AND() {
	    return this.getToken(WeftParser.AND, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitAndCond(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.AndCondContext = AndCondContext;

class NotCondContext extends ConditionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NOT() {
	    return this.getToken(WeftParser.NOT, 0);
	};

	condition() {
	    return this.getTypedRuleContext(ConditionContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitNotCond(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.NotCondContext = NotCondContext;

class CompareCondContext extends ConditionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	compOp() {
	    return this.getTypedRuleContext(CompOpContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitCompareCond(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.CompareCondContext = CompareCondContext;

class ParenCondContext extends ConditionContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	LPAREN() {
	    return this.getToken(WeftParser.LPAREN, 0);
	};

	condition() {
	    return this.getTypedRuleContext(ConditionContext,0);
	};

	RPAREN() {
	    return this.getToken(WeftParser.RPAREN, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitParenCond(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.ParenCondContext = ParenCondContext;

class CompOpContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_compOp;
    }

	EQ() {
	    return this.getToken(WeftParser.EQ, 0);
	};

	NEQ() {
	    return this.getToken(WeftParser.NEQ, 0);
	};

	LT() {
	    return this.getToken(WeftParser.LT, 0);
	};

	LTE() {
	    return this.getToken(WeftParser.LTE, 0);
	};

	GT() {
	    return this.getToken(WeftParser.GT, 0);
	};

	GTE() {
	    return this.getToken(WeftParser.GTE, 0);
	};

	HAS() {
	    return this.getToken(WeftParser.HAS, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitCompOp(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}



class ExprContext extends antlr4.ParserRuleContext {

    constructor(parser, parent, invokingState) {
        if(parent===undefined) {
            parent = null;
        }
        if(invokingState===undefined || invokingState===null) {
            invokingState = -1;
        }
        super(parent, invokingState);
        this.parser = parser;
        this.ruleIndex = WeftParser.RULE_expr;
    }


	 
		copyFrom(ctx) {
			super.copyFrom(ctx);
		}

}


class StringExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	STRING() {
	    return this.getToken(WeftParser.STRING, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitStringExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.StringExprContext = StringExprContext;

class BoolExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	BOOL() {
	    return this.getToken(WeftParser.BOOL, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitBoolExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.BoolExprContext = BoolExprContext;

class MulDivExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null;;
        super.copyFrom(ctx);
    }

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	STAR() {
	    return this.getToken(WeftParser.STAR, 0);
	};

	SLASH() {
	    return this.getToken(WeftParser.SLASH, 0);
	};

	MOD() {
	    return this.getToken(WeftParser.MOD, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitMulDivExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.MulDivExprContext = MulDivExprContext;

class NumberExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	NUMBER() {
	    return this.getToken(WeftParser.NUMBER, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitNumberExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.NumberExprContext = NumberExprContext;

class VarExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitVarExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.VarExprContext = VarExprContext;

class CallExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	ID() {
	    return this.getToken(WeftParser.ID, 0);
	};

	LPAREN() {
	    return this.getToken(WeftParser.LPAREN, 0);
	};

	RPAREN() {
	    return this.getToken(WeftParser.RPAREN, 0);
	};

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	COMMA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(WeftParser.COMMA);
	    } else {
	        return this.getToken(WeftParser.COMMA, i);
	    }
	};


	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitCallExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.CallExprContext = CallExprContext;

class ListExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	LBRACK() {
	    return this.getToken(WeftParser.LBRACK, 0);
	};

	RBRACK() {
	    return this.getToken(WeftParser.RBRACK, 0);
	};

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	COMMA = function(i) {
		if(i===undefined) {
			i = null;
		}
	    if(i===null) {
	        return this.getTokens(WeftParser.COMMA);
	    } else {
	        return this.getToken(WeftParser.COMMA, i);
	    }
	};


	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitListExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.ListExprContext = ListExprContext;

class ParenExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	LPAREN() {
	    return this.getToken(WeftParser.LPAREN, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	RPAREN() {
	    return this.getToken(WeftParser.RPAREN, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitParenExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.ParenExprContext = ParenExprContext;

class AddSubExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        this.op = null;;
        super.copyFrom(ctx);
    }

	expr = function(i) {
	    if(i===undefined) {
	        i = null;
	    }
	    if(i===null) {
	        return this.getTypedRuleContexts(ExprContext);
	    } else {
	        return this.getTypedRuleContext(ExprContext,i);
	    }
	};

	PLUS() {
	    return this.getToken(WeftParser.PLUS, 0);
	};

	MINUS() {
	    return this.getToken(WeftParser.MINUS, 0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitAddSubExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.AddSubExprContext = AddSubExprContext;

class UnaryMinusExprContext extends ExprContext {

    constructor(parser, ctx) {
        super(parser);
        super.copyFrom(ctx);
    }

	MINUS() {
	    return this.getToken(WeftParser.MINUS, 0);
	};

	expr() {
	    return this.getTypedRuleContext(ExprContext,0);
	};

	accept(visitor) {
	    if ( visitor instanceof WeftVisitor ) {
	        return visitor.visitUnaryMinusExpr(this);
	    } else {
	        return visitor.visitChildren(this);
	    }
	}


}

WeftParser.UnaryMinusExprContext = UnaryMinusExprContext;


WeftParser.ProgramContext = ProgramContext; 
WeftParser.SceneContext = SceneContext; 
WeftParser.BlockContext = BlockContext; 
WeftParser.StatementContext = StatementContext; 
WeftParser.ShowStmtContext = ShowStmtContext; 
WeftParser.AskStmtContext = AskStmtContext; 
WeftParser.SetStmtContext = SetStmtContext; 
WeftParser.AddStmtContext = AddStmtContext; 
WeftParser.RemoveStmtContext = RemoveStmtContext; 
WeftParser.ChoiceStmtContext = ChoiceStmtContext; 
WeftParser.ChoiceOptionContext = ChoiceOptionContext; 
WeftParser.IfStmtContext = IfStmtContext; 
WeftParser.GotoStmtContext = GotoStmtContext; 
WeftParser.EndStmtContext = EndStmtContext; 
WeftParser.ConditionContext = ConditionContext; 
WeftParser.CompOpContext = CompOpContext; 
WeftParser.ExprContext = ExprContext; 
