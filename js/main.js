document.addEventListener('DOMContentLoaded', () => {
    // DADOS DA EMPRESA
    const config = {
        name: "Ds Glass Esquadria e Vidraçaria",
        whatsapp: "5531996428321",
        phone: "(31) 99642-8321",
        schedule: "Atendimento de Segunda a Sexta 08:00 às 11:45 e 13:00 ás 17:00"
    };

    // 1. MENU MOBILE
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    if(menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });
        // Fechar ao clicar no link
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => navMenu.classList.remove('active'));
        });
    }

    // 2. WHATSAPP FLUTUANTE COM H1 DINÂMICO
    const waFloat = document.getElementById('whatsapp-float');
    if(waFloat) {
        // Pega o H1 da página dinamicamente
        const h1Tag = document.querySelector('h1');
        const pageH1 = h1Tag ? h1Tag.innerText.trim() : 'Página Inicial';
        
        const message = encodeURIComponent(`Olá ${config.name}, estou vindo da página: ${pageH1}. Gostaria de mais informações.`);
        const waUrl = `https://wa.me/${config.whatsapp}?text=${message}`;
        
        waFloat.href = waUrl;
        
        // Injeta o SVG do WhatsApp
        waFloat.innerHTML = `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.132 6.742 3.054 9.378L1.054 31.29l6.118-1.962A15.926 15.926 0 0016.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0zm9.326 22.614c-.39 1.1-1.932 2.014-3.17 2.28-.846.18-1.95.324-5.67-1.218-4.762-1.97-7.826-6.81-8.064-7.126-.23-.316-1.928-2.568-1.928-4.896s1.22-3.474 1.654-3.95c.39-.432.916-.558 1.222-.558.15 0 .284.008.406.014.39.016.588.024.846.552.322.654 1.104 2.698 1.2 2.894.098.196.196.46.06.734-.136.28-.204.454-.406.7-.202.246-.426.55-.608.738-.202.212-.414.442-.178.868.236.426 1.05 1.732 2.256 2.806 1.55 1.376 2.858 1.802 3.284 2.004.426.202.674.17.92-.108.246-.28.1.062 1.05-1.234.202-.278.45-.234.76-.14.31.094 1.972.93 2.31 1.1.338.17.564.254.648.394.084.14.084.814-.306 1.914z"/></svg>`;
    }

    // 3. BOTÕES CTA DO HERO (TAMBÉM ENVIA O H1)
    document.querySelectorAll('.hero-cta-wa').forEach(btn => {
        const h1Tag = document.querySelector('h1');
        const pageH1 = h1Tag ? h1Tag.innerText.trim() : 'Página Inicial';
        const message = encodeURIComponent(`Olá ${config.name}, estou vindo da página: ${pageH1}. Quero solicitar um orçamento!`);
        btn.href = `https://wa.me/${config.whatsapp}?text=${message}`;
    });

    // 4. SCROLL SUAVE PARA ÂNCORAS INTERNAS
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});
