const http = require('http');

http.get('http://gonext-api.local/wp-json/gonext/v1/header-settings', (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    const data = JSON.parse(body);

    console.log('=== STRUCTURE RACINE ===');
    console.log('Cles:', Object.keys(data));
    console.log('Nombre de menus:', data.menus ? data.menus.length : 'PAS DE MENUS');
    console.log('');

    if (data.menus) {
      data.menus.forEach((m, i) => {
        console.log('=== MENU ' + (i+1) + ' ===');
        console.log('  Cles du menu:', Object.keys(m));
        console.log('  menu_label:', JSON.stringify(m.menu_label));
        console.log('  menu_link:', JSON.stringify(m.menu_link));
        console.log('  dropdown_groups type:', typeof m.dropdown_groups, Array.isArray(m.dropdown_groups) ? '(array, len=' + m.dropdown_groups.length + ')' : m.dropdown_groups === false ? '(false)' : '');
        console.log('  titre_button:', JSON.stringify(m.titre_button));
        console.log('  button_de_menu:', JSON.stringify(m.button_de_menu));
        console.log('  titre_button_2:', JSON.stringify(m.titre_button_2));
        console.log('  button_de_menu_2:', JSON.stringify(m.button_de_menu_2));

        if (Array.isArray(m.dropdown_groups)) {
          m.dropdown_groups.forEach((g, j) => {
            console.log('  --- Groupe ' + (j+1) + ' ---');
            console.log('    group_title:', JSON.stringify(g.group_title));
            console.log('    lien_titre_du_groupe:', JSON.stringify(g.lien_titre_du_groupe));
            console.log('    group_links type:', typeof g.group_links, Array.isArray(g.group_links) ? '(array, len=' + g.group_links.length + ')' : g.group_links);
            if (Array.isArray(g.group_links)) {
              g.group_links.forEach((l, k) => {
                console.log('      link ' + (k+1) + ': label=' + JSON.stringify(l.link_label) + ' url=' + JSON.stringify(l.link_url));
              });
            }
          });
        }
        console.log('');
      });
    }

    // Test convertUrl
    console.log('=== TEST CONVERTURL ===');
    function convertUrl(url) {
      if (!url || url === '#' || url === '') return '#';
      try {
        if (url.startsWith('/')) return url;
        if (url.startsWith('http')) {
          const parsed = new URL(url);
          const segments = parsed.pathname.split('/').filter(Boolean);
          return segments.length > 0 ? '/' + segments[segments.length - 1] : '/';
        }
        return '/' + url.replace(/^\//, '').replace(/\/$/, '');
      } catch { return '#'; }
    }

    const allUrls = [];
    data.menus.forEach(m => {
      if (m.menu_link) allUrls.push({ source: 'menu_link:' + m.menu_label, raw: m.menu_link, converted: convertUrl(m.menu_link) });
      if (Array.isArray(m.dropdown_groups)) {
        m.dropdown_groups.forEach(g => {
          if (g.lien_titre_du_groupe) allUrls.push({ source: 'group:' + g.group_title, raw: g.lien_titre_du_groupe, converted: convertUrl(g.lien_titre_du_groupe) });
          if (Array.isArray(g.group_links)) {
            g.group_links.forEach(l => {
              if (l.link_url) allUrls.push({ source: 'link:' + l.link_label, raw: l.link_url, converted: convertUrl(l.link_url) });
            });
          }
        });
      }
    });

    console.log('\nToutes les URLs converties:');
    allUrls.forEach(u => {
      const problem = u.converted === '#' || u.converted === '/';
      console.log((problem ? 'PROBLEME ' : '  OK     ') + u.converted.padEnd(60) + ' <- ' + u.raw.substring(0, 60) + ' [' + u.source + ']');
    });
  });
}).on('error', e => console.error('Erreur:', e.message));
