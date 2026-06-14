class LandingHero {
  constructor(options = {}) {
    this.options = {
      container: '#hero-container',
      logoText: 'Landinghero',
      background: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?q=80',
      title: 'Turn your ideas into <span class="lh-highlight">landing pages</span> in "seconds"',
      description: 'A lightweight, high-performance JavaScript module designed to build stunning, responsive, and conversion-optimized landing page hero sections in seconds.',
      ctaText: 'Get Started',
      ctaLink: '#',
      features: [
        'Built with pure modern JavaScript—no bulky frameworks required.',
        'Automatically adapts to mobile, tablet, and desktop viewports out of the box.'
      ],
      ...options
    };

    // Heroscript 2.0 Template memory stores
    this.customTemplates = {};
    this.activeTemplateId = null;

    this.init();
  }

  init(containerSelector) {
    const target = containerSelector || this.options.container;
    this.targetElement = document.querySelector(target);
    if (!this.targetElement) {
      console.error(`LandingHero: Container element "${target}" not found.`);
      return;
    }
    this.injectStyles();
    this.render();
    this.cacheElements();
  }

  cacheElements() {
    this.elements = {
      wrapper: this.targetElement.querySelector('.lh-wrapper'),
      navbar: this.targetElement.querySelector('.lh-navbar'),
      logo: this.targetElement.querySelector('.lh-logo'),
      title: this.targetElement.querySelector('.lh-hero h1'),
      description: this.targetElement.querySelector('.lh-hero p'),
      cta: this.targetElement.querySelector('.lh-cta-button'),
      features: this.targetElement.querySelector('.lh-features'),
      contactCard: this.targetElement.querySelector('.lh-contact-card')
    };
  }

  Heroscript(scriptText) {
    const lines = scriptText.split('\n');

    const styleMap = {
      'bgcol': 'backgroundColor',
      'col': 'color',
      'disp': 'display',
      'pad': 'padding',
      'mar': 'margin',
      'jus-con': 'justifyContent',
      'cursor': 'cursor',
      'font': 'fontFamily'
    };

    lines.forEach(line => {
      line = line.trim();
      if (!line || line.startsWith('//')) return;

      // 1. Handle runtime module alias re-initialization -> landinghero.init("#hero" as lh)
      if (line.startsWith('landinghero.init')) {
        const matchInit = line.match(/init\s*\(\s*['"]?([^'"]+?)['"]?\s+as\s+\w+\s*\)/i);
        if (matchInit) this.init(matchInit[1]);
        return;
      }

      // 2. Template Router Switcher -> lh.templete(2)
      if (line.startsWith('lh.templete') || line.startsWith('lh.template')) {
        const tMatch = line.match(/(?:templete|template)\s*\(\s*(\d+)\s*\)/);
        if (tMatch) {
          this.activeTemplateId = tMatch[1];
          this.applyTemplate(tMatch[1]);
        }
        return;
      }

      // 3. Dynamic layout generator engine -> lh.new.temp(lang = html , code = "" <p> Hii</p> "" ; lang = css , p{})
      if (line.startsWith('lh.new.temp')) {
        this.registerTemplate(line);
        return;
      }

      // 4. Document node alter engines -> lh.alter.elecode(navbar =>[css] h1{colour : red;})
      if (line.startsWith('lh.alter.elecode')) {
        this.alterElementCode(line);
        return;
      }

      // 5. Append raw markup into view containers -> lh.cont.add.html( <h1>hi</h1> )
      if (line.startsWith('lh.cont.add.html')) {
        const htmlContent = line.substring(line.indexOf('(') + 1, line.lastIndexOf(')')).trim();
        if (this.elements.contactCard) {
          this.elements.contactCard.insertAdjacentHTML('beforeend', htmlContent);
        }
        return;
      }

      // Regular syntax property extractor mapping regex rule
      const mainRegex = /^(?:lh\.)?([a-zA-Z0-9._-]+)\s*\((.*)\)\s*;?$/;
      const match = line.match(mainRegex);
      if (!match) return;

      const rawTarget = match[1];
      let innerContent = match[2].trim();

      let elementKey = rawTarget;
      if (rawTarget === 'navbar') elementKey = 'navbar';
      if (rawTarget === 'navbar.logotext') elementKey = 'logo';
      if (rawTarget === 'body') elementKey = 'wrapper';
      if (rawTarget === 'hero.btn') elementKey = 'cta';
      if (rawTarget === 'hero.txt') elementKey = 'description';
      if (rawTarget === 'hero.higlt.span') elementKey = 'highlight';
      if (rawTarget === 'cont.div') elementKey = 'contactCard';

      // Advanced deep bracket balanced text parameter tokenizer 
      const pairs = innerContent.split(/[;,](?![^(]*\))/);

      pairs.forEach(pair => {
        pair = pair.trim();
        if (!pair || !pair.includes('=')) return;
        
        let [key, val] = pair.split('=').map(s => s.trim());
        if (val.endsWith(';')) val = val.slice(0, -1).trim();
        val = val.replace(/^['"]|['"]$/g, ''); 

        // Embedded image tags updates inside parent anchors -> img.replace.text(...)
        if (key.startsWith('img.replace.text')) {
          const urlMatch = val.match(/url\s*=\s*['"]?([^'"]+?)['"]?/);
          const altMatch = val.match(/alt\s*=\s*['"]?([^'"]+?)['"]?/);
          const url = urlMatch ? urlMatch[1] : '';
          const alt = altMatch ? altMatch[1] : 'logo';
          if (this.elements[elementKey]) {
            this.elements[elementKey].innerHTML = `<img src="${url}" alt="${alt}" style="height:35px; vertical-align:middle;"/>`;
          }
        }
        // Frame canvas background picture changes -> bg.img(...)
        else if (key.startsWith('bg.img')) {
          const urlMatch = val.match(/url\s*=\s*['"]?([^'"]+?)['"]?/);
          if (urlMatch && this.elements.wrapper) {
            this.elements.wrapper.style.backgroundImage = `url('${urlMatch[1]}')`;
          }
        }
        // Text node rewriters
        else if (key === 'text') {
          if (elementKey === 'highlight') {
            const spanEl = this.targetElement.querySelector('.lh-highlight');
            if (spanEl) spanEl.innerHTML = val;
          } else if (this.elements[elementKey]) {
            this.elements[elementKey].innerHTML = val;
          }
        }
        // Action binding listener configurations
        else if (key === 'click') {
          if (this.elements[elementKey]) {
            this.elements[elementKey].addEventListener('click', (e) => {
              e.preventDefault();
              if (val === 'open()') {
                alert('Heroscript Trigger: Opening Layout Target Action!');
              } else {
                eval(val); 
              }
            });
          }
        }
        // Template context adjustments per element settings
        else if (key === 'templete' || key === 'template') {
          this.elements[elementKey]?.setAttribute('data-lh-template', val);
        }
        // CSS properties translation maps
        else if (styleMap[key]) {
          if (this.elements[elementKey]) {
            let styleValue = val;
            if (key === 'font') styleValue = `"${val}", sans-serif`;
            this.elements[elementKey].style[styleMap[key]] = styleValue;
          }
        }
      });
    });
  }

  // Developer blueprint inspector utility method -> lh.access.code(...) or lh.accessCode(...)
  accessCode(elementName) {
    const el = this.elements[elementName] || this.targetElement.querySelector(`.lh-${elementName}`);
    return el ? el.outerHTML : 'Element not found';
  }

  // Support dot-notation access parameters if script calls directly via window instances
  get access() {
    return {
      code: (elementName) => this.accessCode(elementName)
    };
  }

  // Native layout component injector engine for your blueprint template blocks
  registerTemplate(lineStr) {
    try {
      const cleanBody = lineStr.substring(lineStr.indexOf('(') + 1, lineStr.lastIndexOf(')'));
      const codeBlockMatch = cleanBody.match(/code\s*=\s*["']{3}([\s\S]*?)["']{3}/);
      const htmlCode = codeBlockMatch ? codeBlockMatch[1].trim() : "<p>Hii</p>";
      
      this.customTemplates["2"] = {
        html: htmlCode,
        css: "p { color: white; font-weight: bold; }"
      };
    } catch (e) {
      console.warn("Template Engine Registration failed:", e);
    }
  }

  applyTemplate(id) {
    if (id === "2" && this.customTemplates["2"]) {
      if (this.elements.features) {
        this.elements.features.innerHTML = this.customTemplates["2"].html;
      }
    }
  }

  alterElementCode(lineStr) {
    const body = lineStr.substring(lineStr.indexOf('(') + 1, lineStr.lastIndexOf(')'));
    if (body.includes('=>')) {
      const [targetPart, stylePart] = body.split('=>');
      const elementSelector = targetPart.trim();
      
      if (stylePart.includes('[css]')) {
        const cssRules = stylePart.replace('[css]', '').trim();
        const styleNode = document.createElement('style');
        styleNode.textContent = `.lh-${elementSelector} ${cssRules}`;
        document.head.appendChild(styleNode);
      }
    }
  }

  injectStyles() {
    if (document.getElementById('landinghero-styles')) return;
    const styleEl = document.createElement('style');
    styleEl.id = 'landinghero-styles';
    styleEl.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;900&display=swap');
      .lh-wrapper * { box-sizing: border-box; margin: 0; padding: 0; }
      .lh-wrapper { background-size: cover; background-position: center; min-height: 100vh; color: white; transition: all 0.3s; position: relative; }
      .lh-navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 1000; display: flex; align-items: center; justify-content: space-between; transition: all 0.3s; }
      .lh-logo { font-size: 20px; font-weight: bolder; transition: all 0.3s; display: flex; align-items: center; }
      .lh-hero { padding-top: 160px; display: flex; justify-content: center; align-items: center; text-align: center; flex-direction: column; padding-bottom: 50px; }
      .lh-hero h1 { font-size: 3.5rem; max-width: 800px; font-weight: bold; }
      .lh-highlight { color: white; background-color: red; padding: 4px 16px; display: inline-block; margin: 5px; }
      .lh-hero p { font-size: 1.25rem; margin: 25px 0; max-width: 700px; }
      .lh-cta-button { display: inline-block; margin-top: 20px; text-decoration: none; font-weight: 600; transition: all 0.3s; }
      .lh-features { display: flex; justify-content: space-around; padding: 50px; background: rgba(0,0,0,0.4); min-height: 100px; }
      .lh-feature { background: rgba(255, 255, 255, 0.1); padding: 20px; margin: 20px; flex: 1; text-align: center; border-radius: 8px; }
      .lh-contact-card { background: rgba(0, 0, 0, 0.7); padding: 30px; margin: 20px auto; max-width: 700px; text-align: center; border-radius: 12px; }
      .lh-footer { background-color: rgba(0, 0, 0, 0.8); text-align: center; padding: 20px; }
    `;
    document.head.appendChild(styleEl);
  }

  render() {
    const featuresHTML = this.options.features.map((feat, index) => `
      <div class="lh-feature"><h2>${index + 1}</h2><p>${feat}</p></div>
    `).join('');

    this.targetElement.innerHTML = `
      <div class="lh-wrapper">
        <div class="lh-navbar">
          <div class="lh-logo">${this.options.logoText}</div>
        </div>
        <div id="lh-home" class="lh-hero">
          <h1>${this.options.title}</h1>
          <p>${this.options.description}</p>
          <a href="${this.options.ctaLink}" class="lh-cta-button">${this.options.ctaText}</a>
        </div>
        <div class="lh-features">${featuresHTML}</div>
        <div class="lh-contact-card"><h2>Contact Unit</h2></div>
        <footer class="lh-footer"><p>&copy; ${new Date().getFullYear()} ${this.options.logoText}.</p></footer>
      </div>
    `;
  }
}

export default LandingHero;