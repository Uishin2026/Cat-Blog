document.addEventListener('DOMContentLoaded', function() {
    const niceBtn = document.querySelector('.n-btn');
    
    niceBtn.addEventListener('click', function() {
        // is-activeクラスがあれば削除、なければ追加
        this.classList.toggle('is-active');
    });
});