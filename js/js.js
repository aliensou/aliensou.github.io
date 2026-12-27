var valine_appid = $("#valine_appid").val();
var valine_appKey = $("#valine_appKey").val();
var placeholder = $("#placeholder").val();
var lang = $("#lang").val();

// 评论服务加载不到时，不影响页面的其他功能
if (window.Valine && document.getElementById("vcomments")) new Valine({
    el: '#vcomments',
    appId: valine_appid,
    appKey: valine_appKey,
    placeholder: placeholder,
    avatar: "robohash",
    lang: lang
})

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
