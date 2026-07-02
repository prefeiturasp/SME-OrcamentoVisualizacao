import * as d3 from 'd3v4';
import { treemapClick } from './slides.js';

export function create(wrapperId, elementId, data, interactive) {
  let chartDiv = document.getElementById(elementId);
  chartDiv.innerHTML = '';
  let svg = d3.select(chartDiv).append("svg");
  // need to use wrapper because of this issue with firefox: https://bugzilla.mozilla.org/show_bug.cgi?id=874811
  let wrap = document.getElementById(wrapperId);
  let width = wrap.clientWidth;
  let height = wrap.clientHeight;

  let fader = function(color) { return d3.interpolateRgb(color, "#fff")(0.2); },
  color = d3.scaleOrdinal(d3.schemeCategory10.map(fader)),
  format = d3.format(",d");

  let treemap = d3.treemap()
  .tile(d3.treemapResquarify)
  .size([width, height])
  .round(true)
  // FIXME: padding here
  .paddingInner(1);

  let root = d3.hierarchy(data)
  .eachBefore(function(d) { d.data.id = (d.parent ? d.parent.data.id + "-" : "") + d.data.name; })
  .eachBefore(function(d) { d.data.parent = (d.parent ? d.parent.data.id : ""); })
  .sum(sumBySize)
  .sort(function(a, b) { return b.height - a.height || b.value - a.value; });

  treemap(root);

  let cell = svg.selectAll("g")
  .data(root.leaves())
  .enter().append("g")
  .attr("id", function(d) { return "g-" + d.data.id; })
  .attr("class", function(d) { return d.data.parent; })
  .style("opacity", 0)
  .attr("transform", function(d) { return "translate(" + d.x0 + "," + d.y0 + ")"; });

  cell.append("rect")
  .attr("id", function(d) { return d.data.id; })
  .attr("class", function(d) { return d.data.name; })
  .attr("data-value", function(d) { return d.value; })
  .attr("width", function(d) { return d.x1 - d.x0; })
  .attr("height", function(d) { return d.y1 - d.y0; })
  .attr("stroke", "#fff")
  .attr("stroke-width", 0)
  .attr("fill", function(d) {
      return elementId === "chart-pmsp" ? "#333" : color(d.parent.data.id);
  })
  .attr("data-fill", function(d) {
      return elementId === "chart-pmsp" ? "#333" : color(d.parent.data.id);
  });

  if (interactive) {
    cell.on("click", treemapClick);
  }

  cell.append("clipPath")
  .attr("id", function(d) { return "clip-" + d.data.id; })
  .append("use")
  .attr("xlink:href", function(d) { return "#" + d.data.id; });

  d3.selectAll("input")
  .data([sumBySize, sumByCount], function(d) { return d ? d.name : this.value; })
  .on("change", changed);

  function changed(sum) {
    // Corrigido: 'timeout' não estava definido globalmente no escopo do arquivo original
    // timeout.stop(); 

    treemap(root.sum(sum));

    cell.transition()
    .duration(750)
    .attr("transform", function(d) { return "translate(" + d.x0 + "," + d.y0 + ")"; })
    .select("rect")
    .attr("width", function(d) { return d.x1 - d.x0; })
    .attr("height", function(d) { return d.y1 - d.y0; });
  }

  function sumByCount(d) {
    return d.children ? 0 : 1;
  }

  function sumBySize(d) {
    return d.size;
  }
}

// Exportação padrão agrupada para o index.js
export default {
  create
};