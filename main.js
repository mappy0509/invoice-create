document.addEventListener('DOMContentLoaded', () => {
    // --- 要素の取得 (グローバル) ---
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const overlay = document.getElementById('overlay');
    const navLinks = document.querySelectorAll('.nav-link');
    const pageContents = document.querySelectorAll('.page-content');
    const topHeader = document.getElementById('main-header-title');

    // --- モバイルメニューの開閉機能 ---
    const toggleMenu = () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('hidden');
    };
    if(menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu();
        });
    }
    if(overlay) {
        overlay.addEventListener('click', toggleMenu);
    }

    // --- ページ（コンテンツ）の切り替え機能 ---
    const switchPage = (targetId) => {
        // すべてのページコンテンツを一度非表示にする
        pageContents.forEach(page => {
            page.classList.toggle('hidden', page.id !== targetId);
        });

        // ナビゲーションリンクのアクティブ状態を更新
        navLinks.forEach(nav => {
            const isActive = nav.getAttribute('href') === `#${targetId}`;
            nav.classList.toggle('active', isActive);
            nav.classList.toggle('bg-blue-600', isActive);
            nav.classList.toggle('text-white', isActive);
        });

        // ヘッダーのタイトルを更新
        if(topHeader) {
            const activeLink = document.querySelector(`.nav-link[href="#${targetId}"]`);
            if (activeLink) {
                topHeader.textContent = activeLink.textContent.trim();
            }
        }
    };

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // ページの再読み込みをキャンセル
            const targetId = link.getAttribute('href').substring(1); // 'dashboard', 'invoice-list' など
            switchPage(targetId);

            // モバイル表示の場合はメニューを閉じる
            if (window.innerWidth < 768 && sidebar.classList.contains('open')) {
                toggleMenu();
            }
        });
    });

    // --- ヘッダーのドロップダウン機能 ---
    const notificationButton = document.getElementById('notification-button');
    const notificationDropdown = document.getElementById('notification-dropdown');
    const userButton = document.getElementById('user-button');
    const userDropdown = document.getElementById('user-dropdown');
    const dropdownItems = document.querySelectorAll('.dropdown-item'); // ユーザードロップダウン内のリンク

    const toggleDropdown = (dropdown, otherDropdown) => {
        dropdown.classList.toggle('hidden');
        otherDropdown.classList.add('hidden'); // もう一方を必ず閉じる
    };

    if (notificationButton) {
        notificationButton.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDropdown(notificationDropdown, userDropdown);
        });
    }

    if (userButton) {
        userButton.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleDropdown(userDropdown, notificationDropdown);
        });
    }
    
    // ユーザードロップダウン内のリンクがクリックされた時の処理
    dropdownItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('href').substring(1);
            if (targetId === 'settings') {
                switchPage('settings'); // 設定ページへ切り替え
            }
            userDropdown.classList.add('hidden'); // ドロップダウンを閉じる
        });
    });

    // 画面のどこかをクリックしたら、開いているドロップダウンを閉じる
    window.addEventListener('click', (e) => {
        if (notificationDropdown && !notificationButton.contains(e.target) && !notificationDropdown.contains(e.target)) {
            notificationDropdown.classList.add('hidden');
        }
        if (userDropdown && !userButton.contains(e.target) && !userDropdown.contains(e.target)) {
            userDropdown.classList.add('hidden');
        }
    });

    // --- 新規作成モーダル機能 ---
    const createNewButton = document.getElementById('create-new-button');
    const createNewModal = document.getElementById('create-new-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalCloseButton = document.getElementById('modal-close-button');
    const modalLinks = document.querySelectorAll('.modal-link');

    const openModal = () => createNewModal.classList.remove('hidden');
    const closeModal = () => createNewModal.classList.add('hidden');

    if(createNewButton) createNewButton.addEventListener('click', openModal);
    if(modalOverlay) modalOverlay.addEventListener('click', closeModal);
    if(modalCloseButton) modalCloseButton.addEventListener('click', closeModal);

    // モーダル内のリンク（請求書作成 or 顧客登録）がクリックされた時の処理
    modalLinks.forEach(link => {
        link.addEventListener('click', () => {
            const targetId = link.getAttribute('href').substring(1);
            switchPage(targetId); // 該当ページへ切り替え
            closeModal(); // モーダルを閉じる
        });
    });

    // --- 自社情報（個人/法人）の切り替えデモ ---
    const btnPersonal = document.getElementById('btn-personal');
    const btnCorporate = document.getElementById('btn-corporate');
    const companyInfoArea = document.getElementById('company-info-area');

    const corporateInfoHTML = `
        <p class="font-semibold text-base">株式会社サンプル</p>
        <p class="mt-2">〒160-0023</p>
        <p>東京都新宿区西新宿2-8-1</p>
        <p>TEL: 03-9876-5432</p>
        <p class="mt-1">登録番号: T1234567890123</p>
        <img src="https://placehold.co/100x100/f0f0f0/ccc?text=角印" alt="角印" class="w-16 h-16 ml-auto mt-2 opacity-30">`;

    const personalInfoHTML = `
        <p class="font-semibold text-base">サンプル太郎 (屋号: サンプルデザイン)</p>
        <p class="mt-2">〒160-0023</p>
        <p>東京都新宿区西新宿2-8-1</p>
        <p>TEL: 090-1234-5678</p>
        <p class="mt-1">登録番号: T9876543210987</p>`;

    const toggleCompanyType = (isPersonal) => {
        if(btnPersonal) {
            btnPersonal.classList.toggle('bg-blue-600', isPersonal);
            btnPersonal.classList.toggle('text-white', isPersonal);
            btnPersonal.classList.toggle('shadow', isPersonal);
        }
        if(btnCorporate) {
            btnCorporate.classList.toggle('bg-blue-600', !isPersonal);
            btnCorporate.classList.toggle('text-white', !isPersonal);
            btnCorporate.classList.toggle('shadow', !isPersonal);
        }
        
        if (companyInfoArea) {
            companyInfoArea.innerHTML = isPersonal ? personalInfoHTML : corporateInfoHTML;
        }
    };

    if(btnPersonal) btnPersonal.addEventListener('click', () => toggleCompanyType(true));
    if(btnCorporate) btnCorporate.addEventListener('click', () => toggleCompanyType(false));

    // --- 請求書/領収書の切り替えデモ ---
    const btnInvoice = document.getElementById('btn-invoice');
    const btnReceipt = document.getElementById('btn-receipt');
    const docTitle = document.getElementById('document-title');
    const previewTitle = document.getElementById('preview-title');
    const totalTitle = document.getElementById('total-title');
    const paymentInfoArea = document.getElementById('payment-info-area');
    
    const toggleDocumentType = (isInvoice) => {
        if(btnInvoice) {
            btnInvoice.classList.toggle('bg-white', isInvoice);
            btnInvoice.classList.toggle('text-blue-600', isInvoice);
            btnInvoice.classList.toggle('shadow-sm', isInvoice);
        }
        
        if(btnReceipt) {
            btnReceipt.classList.toggle('bg-white', !isInvoice);
            btnReceipt.classList.toggle('text-blue-600', !isInvoice);
            btnReceipt.classList.toggle('shadow-sm', !isInvoice);
        }

        if (docTitle) docTitle.textContent = isInvoice ? '請求書 (INV-0012)' : '領収書 (RCPT-0012)';
        if (previewTitle) previewTitle.textContent = isInvoice ? '請求書' : '領収書';
        if (totalTitle) totalTitle.textContent = isInvoice ? 'ご請求金額' : '領収金額';
        if (paymentInfoArea) paymentInfoArea.style.display = isInvoice ? 'grid' : 'none'; // 領収書では振込先を非表示
    };

    if(btnInvoice) btnInvoice.addEventListener('click', () => toggleDocumentType(true));
    if(btnReceipt) btnReceipt.addEventListener('click', () => toggleDocumentType(false));
});

