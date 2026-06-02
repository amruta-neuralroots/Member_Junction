import {
  parse
} from "./chunk-GPIRAVGP.js";
import "./chunk-PLXGLDPL.js";
import "./chunk-TJA77OX7.js";
import "./chunk-SYBLQPLQ.js";
import "./chunk-JZ6USQU5.js";
import "./chunk-2NYFQPWR.js";
import "./chunk-2BJNZEWY.js";
import "./chunk-EHHW3HCQ.js";
import "./chunk-GG7K7FH4.js";
import "./chunk-TN6AHHJ2.js";
import "./chunk-7GE6SKHN.js";
import "./chunk-Y566SOV5.js";
import {
  selectSvgElement
} from "./chunk-IO43ZXEG.js";
import {
  configureSvgSize
} from "./chunk-LTKGO4XE.js";
import {
  __name,
  log
} from "./chunk-FH343BEK.js";
import "./chunk-DW4IR4UK.js";
import {
  __async
} from "./chunk-EGNDA33F.js";

// ../../node_modules/mermaid/dist/chunks/mermaid.core/infoDiagram-5YYISTIA.mjs
var parser = {
  parse: __name((input) => __async(null, null, function* () {
    const ast = yield parse("info", input);
    log.debug(ast);
  }), "parse")
};
var DEFAULT_INFO_DB = {
  version: "11.15.0" + (true ? "" : "-tiny")
};
var getVersion = __name(() => DEFAULT_INFO_DB.version, "getVersion");
var db = {
  getVersion
};
var draw = __name((text, id, version) => {
  log.debug("rendering info diagram\n" + text);
  const svg = selectSvgElement(id);
  configureSvgSize(svg, 100, 400, true);
  const group = svg.append("g");
  group.append("text").attr("x", 100).attr("y", 40).attr("class", "version").attr("font-size", 32).style("text-anchor", "middle").text(`v${version}`);
}, "draw");
var renderer = { draw };
var diagram = {
  parser,
  db,
  renderer
};
export {
  diagram
};
//# sourceMappingURL=infoDiagram-5YYISTIA-BYNCIXVY.js.map
