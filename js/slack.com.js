const text = "We’ve redirected you to the desktop app."

// The text shows before the app opens. Leaving at once can cancel the launch.
const leaveDelay = 500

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
    setTimeout(leave, leaveDelay)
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
