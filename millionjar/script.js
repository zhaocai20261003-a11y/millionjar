const CONFIG = { dataUrl: './data.json' };
const $ = (id) => document.getElementById(id);

async function loadAndRender() {
    try {
        const res = await fetch(CONFIG.dataUrl);
        const data = await res.json();
        render(data);
    } catch (err) {
        render({ current: 0, target: 1000000, donations: [] });
    }
}

function render(data) {
    const current = Number(data.current) || 0;
    const target = Number(data.target) || 1000000;
    const fmt = (n) => '￥ ' + n.toLocaleString('zh-CN');

    $('currentAmount').textContent = fmt(current);
    $('targetAmount').textContent = '/ ' + fmt(target);

    const percent = Math.min((current / target) * 100, 100);
    $('progressPercent').textContent = percent.toFixed(1) + '%';
    $('remainingAmount').textContent = '还差 ' + fmt(Math.max(target - current, 0));
    $('progressFill').style.width = percent + '%';

    const wall = $('donationWall');
    wall.innerHTML = '';
    const donations = data.donations || [];
    if (donations.length === 0) {
        wall.innerHTML = '<li style="justify-content:center;color:#86868b;">还没有支持者，来做第一个吧</li>';
        return;
    }

    donations.slice().reverse().forEach((d) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span class="donor-name">${escapeHtml(d.name || '匿名')}</span>
            <span class="donor-amount">+${fmt(Number(d.amount) || 0)}</span>
        `;
        wall.appendChild(li);
    });
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function openPreview() {
    $('previewModal').classList.remove('hidden');
}

function closePreview() {
    $('previewModal').classList.add('hidden');
}

loadAndRender();