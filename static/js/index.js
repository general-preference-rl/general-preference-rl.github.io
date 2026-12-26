function copyBibTeX() {
    const bibtexElement = document.getElementById('bibtex-code');
    const button = document.querySelector('.copy-bibtex-btn');
    const copyText = button.querySelector('.copy-text');
    
    if (bibtexElement) {
        navigator.clipboard.writeText(bibtexElement.textContent).then(function() {
            button.classList.add('copied');
            copyText.textContent = 'Cop';
            
            setTimeout(function() {
                button.classList.remove('copied');
                copyText.textContent = 'Copy';
            }, 2000);
        }).catch(function(err) {
            console.error('Failed to copy: ', err);
            const textArea = document.createElement('textarea');
            textArea.value = bibtexElement.textContent;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            
            button.classList.add('copied');
            copyText.textContent = 'Cop';
            setTimeout(function() {
                button.classList.remove('copied');
                copyText.textContent = 'Copy';
            }, 2000);
        });
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

window.addEventListener('scroll', function() {
    const scrollButton = document.querySelector('.scroll-to-top');
    if (window.pageYOffset > 300) {
        scrollButton.classList.add('visible');
    } else {
        scrollButton.classList.remove('visible');
    }
});

(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };

  renderMathInElement(document.body, {
    delimiters: [
      { left: "$$", right: "$$", display: true },
      { left: "\\(", right: "\\)", display: false }
    ],
    ignoredTags: ["script", "style", "pre", "code", "textarea"]
  });

  var tablist = $("result-tabs");
  var tabs = Array.prototype.slice.call(tablist.querySelectorAll("button"));
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tablist.hidden = false;
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab); });
    tab.addEventListener("keydown", function (e) {
      var step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (step) { e.preventDefault(); selectTab(tabs[(i + step + tabs.length) % tabs.length], true); }
    });
  });
  selectTab(tabs[0]);

  var runs = {
    "chart-8b": { on: [49.83, 53.96, 56.51, 56.84, 56.47], off: [49.74, 55.92, 52.84, 51.46, 47.82] },
    "chart-2b": { on: [45.62, 48.93, 51.08, 50.81, 50.18], off: [45.39, 48.62, 47.13, 43.85, 39.27] }
  };
  var W = 480, HT = 300, L = 34, R = 56, T = 16, B = 44, lo = 36, hi = 60;
  var x = function (i) { return L + 10 + i * (W - L - R - 10) / 4; };
  var y = function (v) { return T + (hi - v) * (HT - T - B) / (hi - lo); };
  Object.keys(runs).forEach(function (id) {
    var el = $(id), d = runs[id], s = "";
    [40, 45, 50, 55, 60].forEach(function (g) {
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="#e3e8ee"/>' +
        '<text x="' + (L - 8) + '" y="' + (y(g) + 5) + '" text-anchor="end">' + g + "</text>";
    });
    for (var i = 0; i < 5; i++) s += '<text x="' + x(i) + '" y="' + (HT - B + 22) + '" text-anchor="middle">' + (i + 1) + "</text>";
    s += '<text x="' + (x(0) + x(4)) / 2 + '" y="' + (HT - 4) + '" text-anchor="middle">Epoch</text>';
    s += '<line class="cross" y1="' + T + '" y2="' + (HT - B) + '" stroke="#8d95a1" visibility="hidden"/>';
    ["off", "on"].forEach(function (k) {
      var c = "var(--series-" + k + ")";
      s += '<polyline fill="none" stroke-width="2.5" stroke-linejoin="round" style="stroke:' + c + '"' + (k === "off" ? ' stroke-dasharray="6 4"' : "") +
        ' points="' + d[k].map(function (v, i) { return x(i) + "," + y(v); }).join(" ") + '"/>';
      d[k].forEach(function (v, i) {
        s += '<circle cx="' + x(i) + '" cy="' + y(v) + '" r="4.5" stroke="#fff" stroke-width="2" style="fill:' + c + '"/>';
      });
      s += '<text class="value" x="' + (x(4) + 10) + '" y="' + (y(d[k][4]) + 5) + '">' + d[k][4].toFixed(2) + "</text>";
    });
    el.innerHTML = '<svg viewBox="0 0 ' + W + " " + HT + '" role="img" aria-label="' + el.dataset.label + '">' + s + '</svg><div class="tip" hidden></div>';
    var svg = el.querySelector("svg"), tip = el.querySelector(".tip"), cross = el.querySelector(".cross");
    svg.addEventListener("pointermove", function (e) {
      var r = svg.getBoundingClientRect();
      var i = Math.round(((e.clientX - r.left) * W / r.width - x(0)) / (x(1) - x(0)));
      i = Math.max(0, Math.min(4, i));
      cross.setAttribute("x1", x(i)); cross.setAttribute("x2", x(i)); cross.setAttribute("visibility", "visible");
      tip.innerHTML = "<b>Epoch " + (i + 1) + "</b><br>On " + d.on[i].toFixed(2) + "<br>Off " + d.off[i].toFixed(2);
      tip.style.top = i > 2 ? "52%" : "4px";
      tip.style.left = Math.max(12, Math.min(88, 100 * x(i) / W)) + "%";
      if (id === "chart-8b" && i < 3) tip.style.top = "52%";
      tip.hidden = false;
    });
    svg.addEventListener("pointerleave", function () { tip.hidden = true; cross.setAttribute("visibility", "hidden"); });
  });
})();
