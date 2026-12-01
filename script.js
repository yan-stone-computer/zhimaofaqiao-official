/* 智贸法桥官网交互：滚动显现 / 数字计数 / 产品与证据演示 / 菜单 / 证书灯箱 */
(function () {
  'use strict'

  // --- 顶部导航滚动态 ---
  var header = document.getElementById('siteHeader')
  var onScroll = function () {
    if (!header) return
    header.classList.toggle('scrolled', window.scrollY > 24)
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  // --- 移动端菜单 ---
  var toggle = document.getElementById('menuToggle')
  var nav = document.getElementById('mainNav')
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open')
      toggle.setAttribute('aria-expanded', String(open))
    })
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open')
        toggle.setAttribute('aria-expanded', 'false')
      }
    })
  }

  // --- 滚动显现 + 数字计数 ---
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'))

  function runCounter(el) {
    if (el.dataset.done) return
    el.dataset.done = '1'
    var target = Number(el.dataset.count || 0)
    if (reduceMotion) { el.textContent = String(target); return }
    var start = performance.now()
    var duration = 1100
    function tick(now) {
      var p = Math.min((now - start) / duration, 1)
      var eased = 1 - Math.pow(1 - p, 3)
      el.textContent = String(Math.round(target * eased))
      if (p < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'))
  if ('IntersectionObserver' in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return
        entry.target.classList.add('visible')
        counters.forEach(function (c) {
          if (entry.target.contains(c)) runCounter(c)
        })
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' })
    reveals.forEach(function (el) { observer.observe(el) })
    // 数据条不在 .reveal 内，观察其容器
    var statsBand = document.querySelector('.stats-band')
    if (statsBand) observer.observe(statsBand)
    // 兜底：快速滚动可能跳过交点，仍保证数字最终显示
    window.setTimeout(function () { counters.forEach(runCounter) }, 2600)
  } else {
    reveals.forEach(function (el) { el.classList.add('visible') })
    counters.forEach(runCounter)
  }

  // --- 产品界面切换 ---
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.screen-tab'))
  var screenImage = document.getElementById('screenImage')
  var stageCurrent = document.getElementById('stageCurrent')
  var caption = document.getElementById('showcaseCaption')
  var screens = [
    { src: 'assets/screens/01-法规库.png', caption: '国家、语言、主题筛选与关键词检索，一屏完成法规定位。' },
    { src: 'assets/screens/02-风险自检.png', caption: '六维题库逐题作答，实时呈现进度与风险等级，输出整改建议。' },
    { src: 'assets/screens/03-AI问答.png', caption: '自然语言提问，回答附法规来源、建议动作与免责声明。' },
    { src: 'assets/screens/04-合同审查.png', caption: '合同文件上传解析，按维度定位风险条款并映射法规依据。' },
    { src: 'assets/screens/05-AIGC检测.png', caption: 'AIGC 内容检测作为技术扩展能力，服务材料真实性核验。' }
  ]
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var i = Number(tab.dataset.index || 0)
      tabs.forEach(function (t) {
        var active = t === tab
        t.classList.toggle('active', active)
        t.setAttribute('aria-selected', String(active))
      })
      if (screenImage) {
        screenImage.style.opacity = '0'
        window.setTimeout(function () {
          screenImage.src = screens[i].src
          screenImage.alt = screens[i].caption
          screenImage.style.opacity = '1'
        }, 130)
      }
      if (caption) caption.textContent = screens[i].caption
      if (stageCurrent) stageCurrent.textContent = String(i + 1).padStart(2, '0')
    })
  })

  // --- 证据封存三步演示 ---
  var evidenceTabs = Array.prototype.slice.call(document.querySelectorAll('.evidence-tab'))
  var evidenceImage = document.getElementById('evidenceImage')
  var evidenceStatus = document.getElementById('evidenceStatus')
  var evidenceSteps = [
    { src: 'assets/demo/evidence-input.jpg', alt: '证据封存：选择待校验文件', title: '输入', copy: '读取文件并在浏览器本地计算摘要，不上传原文。' },
    { src: 'assets/demo/evidence-receipt.jpg', alt: '证据封存：生成文件摘要与封签回执', title: '封签', copy: '记录文件名、大小、SHA-256 摘要与封签时间，形成可下载回执。' },
    { src: 'assets/demo/evidence-verify.jpg', alt: '证据封存：重新计算摘要并显示文件一致', title: '复验', copy: '重新计算当前文件摘要并与回执比对；文件一致性与时间证明状态分开显示。' }
  ]
  evidenceTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var i = Number(tab.dataset.index || 0)
      var step = evidenceSteps[i]
      if (!step) return
      evidenceTabs.forEach(function (t) {
        var active = t === tab
        t.classList.toggle('active', active)
        t.setAttribute('aria-selected', String(active))
      })
      if (evidenceImage) {
        evidenceImage.style.opacity = '0'
        window.setTimeout(function () {
          evidenceImage.src = step.src
          evidenceImage.alt = step.alt
          evidenceImage.style.opacity = '1'
        }, 120)
      }
      if (evidenceStatus) evidenceStatus.innerHTML = '<strong>' + step.title + '</strong><span>' + step.copy + '</span>'
    })
  })

  // --- 证书灯箱 ---
  var lightbox = document.getElementById('lightbox')
  var lightboxImg = document.getElementById('lightboxImg')
  var closeBtn = document.getElementById('lightboxClose')

  function closeLightbox() {
    if (!lightbox) return
    lightbox.hidden = true
    if (lightboxImg) lightboxImg.src = ''
    document.body.style.overflow = ''
  }
  Array.prototype.slice.call(document.querySelectorAll('.award-card')).forEach(function (card) {
    card.addEventListener('click', function () {
      if (!lightbox || !lightboxImg) return
      lightboxImg.src = card.dataset.cert || ''
      lightboxImg.alt = '证书大图'
      lightbox.hidden = false
      document.body.style.overflow = 'hidden'
    })
  })
  if (closeBtn) closeBtn.addEventListener('click', closeLightbox)
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox()
    })
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeLightbox()
  })
})()
