document.addEventListener('DOMContentLoaded', function () {
    // アクティブリンク
    var page = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('nav a').forEach(function (a) {
        if (a.getAttribute('href') === page) a.style.color = '#d4a843';
    });

    // フォーム送信
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('留言已提交！');
            form.reset();
        });
    }
});
