const REDIRECT_ORIGIN = 'http://localhost:3000'

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init)
} else {
    main()
}

function main() {
    if (document.querySelector('[data-gitrapid-link]')) return

    const link = document.createElement('a')
    link.textContent = 'Git Rapid'
    link.href = REDIRECT_ORIGIN + window.location.pathname
    link.rel = 'noopener noreferrer'
    link.setAttribute('data-gitrapid-link', 'true')
    link.style.position = 'sticky'
    link.style.bottom = '16px'
    link.style.left = '16px'
    link.style.padding = '6px 10px'
    link.style.borderRadius = '6px'
    link.style.background = 'rgba(240, 246, 252, 0.9)'
    link.style.color = '#24292f'
    link.style.fontWeight = '600'
    link.style.textDecoration = 'none'
    link.style.boxShadow = '0 1px 3px rgba(27,31,36,0.15)'
    link.style.zIndex = '9999'
    document.body.appendChild(link)
}
