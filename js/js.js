document.addEventListener('DOMContentLoaded', (event) => {
    document.querySelectorAll('pre').forEach((block) => {
        hljs.highlightBlock(block);
    });
});

// 首页访问量。取不到数字时保持隐藏
(function () {
    var box = document.getElementById("visits");
    if (!box || !window.fetch) return;
    fetch(box.dataset.url).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        return r.json();
    }).then(function (d) {
        var n = parseInt(String(d.count).replace(/\D/g, ""), 10);
        if (isNaN(n)) return;
        box.querySelector("b").textContent = (n + Number(box.dataset.base)).toLocaleString("en-US");
        box.hidden = false;
    }).catch(function () {});
})();
