// =========================================================================
// 德勝國際法律事務所 — 全站共用導覽列（修改此檔即可同步所有分頁）
// =========================================================================

// 👇 未來要新增「訴訟實務工具」時，只需在這裡複製新增一個項目即可 👇
const PRACTICAL_TOOLS = [
  {
    title: '法院｜地檢署電話快速查詢',
    desc: '全國院檢各股別分機檢索',
    href: 'courts.html',
    icon: 'phone-call',
  },
  // 範例：之後新增第二個工具時，取消下方註解並修改內容
  // {
  //   title: '民事裁判費試算',
  //   desc: '快速估算起訴與上訴裁判費',
  //   href: 'fee-calc.html',
  //   icon: 'calculator',
  // },
];

const CONSULT_FORM_URL = 'https://forms.gle/6vejLw9F3kpizfW69';

(function renderNavbar() {
  const container = document.getElementById('site-navbar');
  if (!container) return;

  // 自動判斷目前頁面（決定錨點要留在本頁或跳回 index.html）
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const isHome = currentFile === '' || currentFile === 'index.html';
  const homePrefix = isHome ? '' : 'index.html';

  const isCases = currentFile === 'cases.html';
  const isArticles = currentFile === 'articles.html';
  const isTeam = currentFile.startsWith('lawyer-');
  const isTools = PRACTICAL_TOOLS.some((t) => t.href === currentFile);

  const desktopLinkClass = (active) =>
    active
      ? 'text-[#a68421] font-bold transition-colors text-base xl:text-lg whitespace-nowrap border-b-2 border-[#d4af37]'
      : 'text-gray-700 hover:text-[#1e293b] font-medium transition-colors text-base xl:text-lg whitespace-nowrap';

  const mobileLinkClass = (active) =>
    active
      ? 'block px-3 py-2 text-[#a68421] bg-[#fbf7e8] rounded-md font-bold'
      : 'block px-3 py-2 text-gray-700 hover:text-[#1e293b] hover:bg-gray-50 rounded-md font-medium';

  // 產生電腦版工具下拉清單
  const desktopToolsHtml = PRACTICAL_TOOLS.map((tool) => {
    const active = tool.href === currentFile;
    return `
      <a href="${tool.href}" class="flex items-start gap-3 px-4 py-3 ${active ? 'bg-[#fbf7e8] text-[#1e293b]' : 'text-gray-700 hover:bg-gray-50 hover:text-[#1e293b]'} transition-colors">
        <i data-lucide="${tool.icon}" class="w-4 h-4 text-[#d4af37] mt-1 shrink-0"></i>
        <div>
          <div class="font-bold text-sm text-[#1e293b]">${tool.title}</div>
          <div class="text-xs text-gray-500 mt-0.5">${tool.desc}</div>
        </div>
      </a>
    `;
  }).join('');

  // 產生手機版工具折疊清單
  const mobileToolsHtml = PRACTICAL_TOOLS.map((tool) => {
    const active = tool.href === currentFile;
    return `
      <a href="${tool.href}" class="block px-3 py-2 text-sm ${active ? 'text-[#1e293b] font-bold bg-gray-50' : 'text-gray-600 hover:text-[#1e293b] hover:bg-gray-50 font-medium'} rounded-md">
        ${tool.title}
      </a>
    `;
  }).join('');

  container.innerHTML = `
    <nav class="bg-white shadow-sm fixed w-full z-50 top-0">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between items-center h-24 md:h-28">
          
          <!-- 左側：Logo -->
          <div class="flex-shrink-0 flex items-center">
            <a href="index.html" class="flex items-center">
              <img src="logo.png" alt="德勝國際法律事務所" class="h-16 md:h-20 w-auto object-contain">
            </a>
          </div>

          <!-- 右側：電腦版選單 -->
          <div class="hidden lg:flex items-center space-x-5 xl:space-x-7">
            <a href="${homePrefix}#about" class="${desktopLinkClass(false)}">關於我們</a>
            <a href="${homePrefix}#services" class="${desktopLinkClass(false)}">專業領域</a>
            <a href="${homePrefix}#team" class="${desktopLinkClass(isTeam)}">律師團隊</a>
            <a href="cases.html" class="${desktopLinkClass(isCases)}">成功案例</a>
            <a href="articles.html" class="${desktopLinkClass(isArticles)}">法律知識</a>

            <!-- 集合式下拉選單：訴訟實務工具 -->
            <div class="relative group">
              <button type="button" class="flex items-center gap-1 ${isTools ? 'text-[#a68421] font-bold' : 'text-gray-700 hover:text-[#1e293b] font-medium'} transition-colors text-base xl:text-lg whitespace-nowrap py-2 focus:outline-none">
                <span>訴訟實務工具</span>
                <i data-lucide="chevron-down" class="w-4 h-4 transition-transform duration-200 group-hover:rotate-180"></i>
              </button>
              <div class="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-200 absolute left-0 top-full pt-2 w-64 z-50">
                <div class="bg-white rounded-sm shadow-xl border border-gray-100 border-t-2 border-t-[#d4af37] py-2">
                  ${desktopToolsHtml}
                </div>
              </div>
            </div>

            <a href="${homePrefix}#contact" class="${desktopLinkClass(false)}">聯絡我們</a>
            <a href="${CONSULT_FORM_URL}" target="_blank" rel="noopener noreferrer" class="bg-[#d4af37] text-white px-5 xl:px-6 py-2.5 rounded-sm hover:bg-yellow-600 transition-colors font-bold text-base xl:text-lg shadow-sm whitespace-nowrap">預約諮詢</a>
          </div>

          <!-- 手機與平板漢堡按鈕 -->
          <div class="lg:hidden flex items-center">
            <button id="vvi-mobile-btn" type="button" class="text-gray-700 hover:text-[#1e293b] focus:outline-none" aria-label="開啟選單" aria-expanded="false">
              <i data-lucide="menu" class="w-8 h-8"></i>
            </button>
          </div>
        </div>
      </div>

      <!-- 手機版下拉選單 -->
      <div id="vvi-mobile-menu" class="hidden lg:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
        <a href="${homePrefix}#about" class="${mobileLinkClass(false)}">關於我們</a>
        <a href="${homePrefix}#services" class="${mobileLinkClass(false)}">專業領域</a>
        <a href="${homePrefix}#team" class="${mobileLinkClass(isTeam)}">律師團隊</a>
        <a href="cases.html" class="${mobileLinkClass(isCases)}">成功案例</a>
        <a href="articles.html" class="${mobileLinkClass(isArticles)}">法律知識</a>

        <!-- 手機版折疊子選單：訴訟實務工具 -->
        <div>
          <button id="vvi-tools-btn" type="button" class="w-full flex items-center justify-between px-3 py-2 ${isTools ? 'text-[#a68421] bg-[#fbf7e8] font-bold' : 'text-gray-700 hover:text-[#1e293b] hover:bg-gray-50 font-medium'} rounded-md focus:outline-none">
            <span>訴訟實務工具</span>
            <i id="vvi-tools-icon" data-lucide="chevron-down" class="w-4 h-4 transition-transform duration-200 ${isTools ? 'rotate-180' : ''}"></i>
          </button>
          <div id="vvi-tools-menu" class="${isTools ? '' : 'hidden'} pl-4 mt-1 space-y-1 border-l-2 border-[#d4af37]/50 ml-3">
            ${mobileToolsHtml}
          </div>
        </div>

        <a href="${homePrefix}#contact" class="${mobileLinkClass(false)}">聯絡我們</a>
        <a href="${CONSULT_FORM_URL}" target="_blank" rel="noopener noreferrer" class="block text-center bg-[#d4af37] text-white px-4 py-2 rounded-sm hover:bg-yellow-600 transition-colors font-medium mt-4">預約諮詢</a>
      </div>
    </nav>
  `;

  // 綁定手機選單開關與點擊後自動收合
  const mobileBtn = document.getElementById('vvi-mobile-btn');
  const mobileMenu = document.getElementById('vvi-mobile-menu');
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!isHidden));
    });
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 綁定手機版「訴訟實務工具」子選單折疊開關
  const toolsBtn = document.getElementById('vvi-tools-btn');
  const toolsMenu = document.getElementById('vvi-tools-menu');
  const toolsIcon = document.getElementById('vvi-tools-icon');
  if (toolsBtn && toolsMenu) {
    toolsBtn.addEventListener('click', () => {
      toolsMenu.classList.toggle('hidden');
      if (toolsIcon) toolsIcon.classList.toggle('rotate-180');
    });
  }

  // 渲染導覽列內的 Lucide 圖示
  if (window.lucide) {
    lucide.createIcons();
  } else {
    window.addEventListener('DOMContentLoaded', () => {
      if (window.lucide) lucide.createIcons();
    });
  }
})();
