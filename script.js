/* ═══════════════════════════════════════════════════
   BYANLIME — script.js
   Interacciones · Demos · Configurador de correo
   ═══════════════════════════════════════════════════ */

(() => {
  const EMAIL_TO = 'info@byanlime.es';

  // ── 0. Intro Animación: Logo centro → aterriza en navbar ─
  const introSplash = document.getElementById('intro-splash');
  const introLogoBox = document.getElementById('intro-logo-box');
  const introSkipBtn = document.getElementById('intro-skip');
  const navLogo = document.querySelector('.nav-logo');

  if (
    introSplash &&
    introLogoBox &&
    navLogo &&
    !document.documentElement.classList.contains('skip-intro')
  ) {
    const timers = [];
    let docked = false;

    document.body.classList.add('intro-active', 'intro-logo-hidden');

    const schedule = (fn, ms) => {
      timers.push(window.setTimeout(fn, ms));
    };

    const dockToNavbar = (fast = false) => {
      if (docked) return;
      docked = true;
      timers.forEach((id) => clearTimeout(id));

      // Asegura que el logo esté completamente formado antes de volar
      introSplash.classList.add('phase-iso', 'phase-word');

      const fromRect = introLogoBox.getBoundingClientRect();
      const toRect = navLogo.getBoundingClientRect();

      if (fromRect.width > 0 && toRect.width > 0) {
        const scale = toRect.width / fromRect.width;
        const dx = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
        const dy = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);

        const flyDuration = fast ? 460 : 820;
        introLogoBox.style.transitionDuration = `${flyDuration}ms`;
        introLogoBox.classList.add('is-flying');
        introSplash.classList.add('is-docking');

        requestAnimationFrame(() => {
          introLogoBox.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
        });

        window.setTimeout(() => {
          document.body.classList.remove('intro-active');
        }, fast ? 40 : 120);

        window.setTimeout(() => {
          document.body.classList.remove('intro-logo-hidden');
          requestAnimationFrame(() => {
            introSplash.classList.add('is-gone');
          });
        }, flyDuration + 20);
      } else {
        document.body.classList.remove('intro-active', 'intro-logo-hidden');
        introSplash.classList.add('is-gone');
      }
    };

    // Secuencia coreografiada (como el vídeo):
    // 1) Isotipo centrado → 2) Se abre BYANLIME → 3) Sale tagline → 4) Vuela arriba-izq
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        introSplash.classList.add('phase-iso');
      });
    });

    schedule(() => introSplash.classList.add('phase-word'), 650);
    schedule(() => introSplash.classList.add('phase-tagline'), 1180);
    schedule(() => dockToNavbar(false), 2300);

    if (introSkipBtn) {
      introSkipBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dockToNavbar(true);
      });
    }

    introSplash.addEventListener('click', () => dockToNavbar(true));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !docked) {
        dockToNavbar(true);
      }
    });
  }

  // ── 1. Navbar sticky & sección activa ──────────────────
  const navbar = document.getElementById('navbar');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 28);

    const scrollPos = window.scrollY + 140;
    let currentId = '';
    for (const sec of observedSections) {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── 2. Menú móvil accesible ────────────────────────────
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  const setMobileMenu = (open) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    mobileMenu.hidden = !open;
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });
  }

  // ── 3. Hero Demo Tabs ──────────────────────────────────
  const demoTabs = document.querySelectorAll('[data-demo-view]');
  const demoPanels = document.querySelectorAll('[data-demo-panel]');

  demoTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const view = tab.dataset.demoView;
      demoTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      demoPanels.forEach((panel) => {
        panel.classList.toggle('active', panel.dataset.demoPanel === view);
      });
    });
  });

  // ── 4. Bento Spotlight Hover ───────────────────────────
  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
  });

  // ── 5. Casos de uso interactivos ───────────────────────
  const USE_CASES = {
    autonomos: {
      tag: 'AUTÓNOMOS · INSTALADORES · CONSULTORES',
      title: 'Presupuestos, partes y cobros desde el móvil, sin papeleo al llegar a casa',
      before: 'Notas sueltas, presupuestos en Word cada noche, clientes sin seguimiento y facturas olvidadas.',
      after: 'Creas presupuestos en 1 minuto desde el móvil, el cliente los acepta online y llevas todo tu mes al día.',
      features: [
        'Presupuestos y albaranes con tu logo en PDF automático',
        'Partes de trabajo con fotos y firma en pantalla',
        'Control de ingresos, gastos y avisos de cobros pendientes',
      ],
      prefillType: 'Autónomo / Freelance',
      mockTitle: 'Panel del profesional',
      mockBadge: 'En tiempo real',
      mockItems: [
        { title: 'Reforma baño · C/ Mayor 14', sub: 'Presupuesto #204 · Firmado hoy', val: '3.200 €', tone: '' },
        { title: 'Revisión caldera · M. García', sub: 'Parte completado + factura enviada', val: 'Cobrado', tone: 'ok' },
        { title: 'Instalación cuadro eléctrico', sub: 'Pendiente de aceptar por cliente', val: 'Enviado', tone: 'warn' },
      ],
      mockSaving: '+8 horas/semana',
      mockTag: 'WEB + MÓVIL',
    },
    servicios: {
      tag: 'CLÍNICAS · ESTÉTICA · DESPACHOS · ENTRENADORES',
      title: 'Agenda inteligente, reservas online y recordatorios que reducen ausencias',
      before: 'Teléfono sonando a todas horas, huecos vacíos por olvidos de clientes y fichas en papel.',
      after: 'Tus clientes reservan cuando pueden, reciben recordatorios automáticos y tú tienes todo su historial en un clic.',
      features: [
        'Calendario por profesional, sala o servicio sin solapamientos',
        'Confirmaciones y recordatorios automáticos por correo',
        'Ficha completa del cliente con historial y bonos activos',
      ],
      prefillType: 'Clínica / Citas',
      mockTitle: 'Agenda diaria · Sala 1 y 2',
      mockBadge: '96% asistencia',
      mockItems: [
        { title: '09:30 · Ana Morales', sub: 'Primera consulta · Recordatorio enviado', val: 'Confirmada', tone: 'ok' },
        { title: '11:00 · Javier Soto', sub: 'Seguimiento · Bono 4/6 sesiones', val: 'En curso', tone: '' },
        { title: '12:30 · Hueco disponible', sub: 'Visible en reservas web automáticas', val: 'Libre', tone: 'warn' },
      ],
      mockSaving: '-65% citas perdidas',
      mockTag: 'AGENDA + PORTAL',
    },
    pymes: {
      tag: 'PYMES · DISTRIBUCIÓN · EQUIPOS EN CAMPO',
      title: 'Todo tu equipo coordinado en un único panel, sin duplicar Excel',
      before: 'Cada departamento con su hoja distinta, retrasos en pedidos y nadie sabe en qué estado está un trabajo.',
      after: 'Información compartida en tiempo real con roles claros: administración, comercial y técnicos alineados.',
      features: [
        'Flujos de trabajo y estados adaptados a tu operativa',
        'Permisos por usuario y trazabilidad de cada cambio',
        'Informes claros de rentabilidad, carga y tiempos de entrega',
      ],
      prefillType: 'Pyme de servicios',
      mockTitle: 'Control operativo · Equipo',
      mockBadge: '12 usuarios activos',
      mockItems: [
        { title: 'Lote #812 · Distribución Levante', sub: 'Albarán validado en almacén', val: 'En ruta', tone: 'ok' },
        { title: 'Incidencia cliente · Grupo Sol', sub: 'Asignada a Técnico #2 · SLA OK', val: 'Abierta', tone: 'warn' },
        { title: 'Cierre semanal de facturación', sub: '38 trabajos listos para facturar', val: '14.900 €', tone: '' },
      ],
      mockSaving: 'Visibilidad 100%',
      mockTag: 'GESTIÓN PYME',
    },
    comercio: {
      tag: 'TIENDAS · ECOMMERCE · VENTA EN REDES',
      title: 'Web profesional, stock controlado y pedidos ordenados de todos tus canales',
      before: 'Pedidos entrando por varios sitios, roturas de stock y horas respondiendo siempre lo mismo.',
      after: 'Un escaparate rápido que convierte visitas en ventas y un panel centralizado para preparar y enviar sin errores.',
      features: [
        'Web o tienda online ultrarrápida y optimizada para móvil',
        'Panel unificado de pedidos, envíos y clientes recurrentes',
        'Control de stock en tiempo real y alertas de reposición',
      ],
      prefillType: 'Comercio / Tienda',
      mockTitle: 'Pedidos y catálogo',
      mockBadge: 'Stock sincronizado',
      mockItems: [
        { title: 'Pedido #1094 · Elena Ruiz', sub: 'Tienda online · Etiqueta generada', val: 'Enviado', tone: 'ok' },
        { title: 'Pedido #1095 · Carlos P.', sub: 'Recogida en tienda local', val: 'Listo', tone: '' },
        { title: 'Alerta stock · Referencia A-14', sub: 'Quedan 3 unidades disponibles', val: 'Reponer', tone: 'warn' },
      ],
      mockSaving: '0 errores de envío',
      mockTag: 'WEB + PEDIDOS',
    },
  };

  const ucStage = document.getElementById('usecase-stage');
  const ucTabs = document.querySelectorAll('.usecase-tab');
  const ucTag = document.getElementById('uc-tag');
  const ucTitle = document.getElementById('uc-title');
  const ucBefore = document.getElementById('uc-before');
  const ucAfter = document.getElementById('uc-after');
  const ucFeatures = document.getElementById('uc-features');
  const ucCta = document.getElementById('uc-cta');
  const ucMockTitle = document.getElementById('uc-mock-title');
  const ucMockBadge = document.getElementById('uc-mock-badge');
  const ucMockList = document.getElementById('uc-mock-list');
  const ucMockFooter = document.getElementById('uc-mock-footer');

  const renderUseCase = (key) => {
    const data = USE_CASES[key];
    if (!data || !ucStage) return;

    ucStage.classList.add('switching');
    window.setTimeout(() => {
      ucTag.textContent = data.tag;
      ucTitle.textContent = data.title;
      ucBefore.textContent = data.before;
      ucAfter.textContent = data.after;
      ucFeatures.innerHTML = data.features.map((f) => `<li>${f}</li>`).join('');
      ucCta.dataset.prefillType = data.prefillType;

      ucMockTitle.textContent = data.mockTitle;
      ucMockBadge.textContent = data.mockBadge;
      ucMockList.innerHTML = data.mockItems
        .map(
          (item) => `
            <div class="mock-item">
              <div>
                <strong>${item.title}</strong>
                <span>${item.sub}</span>
              </div>
              <span class="mock-val ${item.tone}">${item.val}</span>
            </div>`
        )
        .join('');
      ucMockFooter.innerHTML = `
        <span>Impacto habitual: <strong>${data.mockSaving}</strong></span>
        <span class="mono-tag">${data.mockTag}</span>
      `;
      ucStage.classList.remove('switching');
    }, 140);
  };

  ucTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      ucTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });
      renderUseCase(tab.dataset.case);
    });
  });

  // Pre-seleccionar el tipo de negocio al pulsar el CTA del caso de uso
  if (ucCta) {
    ucCta.addEventListener('click', () => {
      const targetType = ucCta.dataset.prefillType;
      const chips = document.querySelectorAll('#business-type-chips .choice-chip');
      chips.forEach((chip) => {
        chip.classList.toggle('active', chip.dataset.value === targetType);
      });
    });
  }

  // ── 6. Acordeón FAQ accesible ──────────────────────────
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const content = item.querySelector('.faq-content');
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // Cierra los demás para mantenerlo limpio
      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          openItem.querySelector('.faq-content').hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!isOpen));
      item.classList.toggle('open', !isOpen);
      content.hidden = isOpen;
    });
  });

  // ── 7. Configurador de consulta por correo ─────────────
  const businessChips = document.querySelectorAll('#business-type-chips .choice-chip');
  const needsChips = document.querySelectorAll('#needs-chips .choice-chip');
  const clientNameInput = document.getElementById('client-name');
  const clientMsgInput = document.getElementById('client-message');
  const briefForm = document.getElementById('brief-form');
  const formStatus = document.getElementById('form-status');
  const copyBriefBtn = document.getElementById('copy-brief-btn');
  const copyBriefText = document.getElementById('copy-brief-text');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailText = document.getElementById('copy-email-text');

  businessChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      businessChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  needsChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
    });
  });

  const buildEmailData = () => {
    const activeBusiness =
      document.querySelector('#business-type-chips .choice-chip.active')?.dataset.value ||
      'Pyme / Autónomo';
    const selectedNeeds = Array.from(
      document.querySelectorAll('#needs-chips .choice-chip.active')
    ).map((c) => c.dataset.value);

    const needsText = selectedNeeds.length
      ? selectedNeeds.join(', ')
      : 'Asesoramiento para solución software a medida';
    const name = clientNameInput?.value.trim();
    const details = clientMsgInput?.value.trim();

    const subject = `Solicitud de presupuesto a medida — ${activeBusiness}${name ? ` (${name})` : ''}`;

    const bodyLines = [
      'Hola equipo de BYANLIME,',
      '',
      'Me gustaría solicitar un presupuesto a medida para mi negocio:',
      '',
      `• Tipo de negocio: ${activeBusiness}`,
      `• Qué necesito: ${needsText}`,
    ];

    if (name) {
      bodyLines.push(`• Nombre / Empresa: ${name}`);
    }

    if (details) {
      bodyLines.push('', 'Detalles del proyecto:', details);
    } else {
      bodyLines.push('', 'Detalles del proyecto:', '(Cuéntanos aquí brevemente cómo trabajas hoy o qué te gustaría mejorar)');
    }

    bodyLines.push('', '¡Muchas gracias! Quedo a la espera de vuestra respuesta.');

    return {
      to: EMAIL_TO,
      subject,
      body: bodyLines.join('\n'),
    };
  };

  const copyToClipboard = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  };

  if (briefForm) {
    briefForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const { to, subject, body } = buildEmailData();
      const mailtoUrl = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;

      if (formStatus) {
        formStatus.textContent = `Se ha preparado tu correo para ${to}. Si no se abre tu app de correo, usa el botón "Copiar resumen".`;
      }
    });
  }

  if (copyBriefBtn) {
    copyBriefBtn.addEventListener('click', async () => {
      const { to, subject, body } = buildEmailData();
      const fullText = `Para: ${to}\nAsunto: ${subject}\n\n${body}`;
      try {
        await copyToClipboard(fullText);
        if (copyBriefText) copyBriefText.textContent = '¡Resumen copiado! Pégalo en tu correo';
        if (formStatus) {
          formStatus.textContent = `Copiado al portapapeles. Envíalo a ${to} desde tu correo habitual.`;
        }
        window.setTimeout(() => {
          if (copyBriefText) copyBriefText.textContent = 'Copiar resumen para pegarlo en Gmail / Outlook';
        }, 3200);
      } catch {
        if (formStatus) {
          formStatus.textContent = `Escríbenos directamente a ${to}.`;
        }
      }
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await copyToClipboard(EMAIL_TO);
        if (copyEmailText) copyEmailText.textContent = '¡Copiado!';
        window.setTimeout(() => {
          if (copyEmailText) copyEmailText.textContent = 'Copiar';
        }, 2200);
      } catch {
        window.location.href = `mailto:${EMAIL_TO}`;
      }
    });
  }

  // ── 8. Animación reveal al hacer scroll ────────────────
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.dataset.delay || '0', 10);
            window.setTimeout(() => el.classList.add('visible'), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();
