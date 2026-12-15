const text = "Link opened in the Linear app"

function leave() {
  if (history.length > 1) {
    history.back()
  } else {
    window.close()
  }
}

function watch() {
  const observer = new MutationObserver(check)

  function check() {
    if (!document.body.innerText.includes(text)) return
    observer.disconnect()
    leave()
  }

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
  })
  setTimeout(() => observer.disconnect(), 1000)
  check()
}

if (document.readyState === "complete") {
  watch()
} else {
  window.addEventListener("load", watch, { once: true })
}
