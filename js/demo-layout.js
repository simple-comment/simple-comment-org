// These controls belong to the demo page. The embedded widget supplies the list.
const widget = document.querySelector("#simple-comment")
const listId = "showcase-comment-list"

function createControl(label, arrow) {
  const button = document.createElement("button")
  button.type = "button"
  button.className = "discussion-layout"
  button.setAttribute("aria-controls", listId)

  const caption = document.createElement("span")
  caption.className = "discussion-layout-label"
  caption.textContent = label
  const icon = document.createElement("span")
  icon.className = "discussion-layout-icon"
  icon.setAttribute("aria-hidden", "true")
  icon.textContent = arrow
  button.append(caption, icon)
  return button
}

const toggle = createControl("Expand discussion", "▾")
const collapse = createControl("Collapse discussion", "▴")
let list = null
let expanded = false

function updateVisibility() {
  const hideToggle =
    !list || (!expanded && list.scrollHeight <= list.clientHeight)
  if (hideToggle && document.activeElement === toggle) list?.focus()
  toggle.hidden = hideToggle
  collapse.hidden = !list || !expanded
}

function setExpanded(value) {
  expanded = value
  widget.classList.toggle("showcase-expanded", expanded)
  toggle.setAttribute("aria-expanded", String(expanded))
  toggle.firstElementChild.textContent = expanded
    ? "Collapse discussion"
    : "Expand discussion"
  toggle.lastElementChild.textContent = expanded ? "▴" : "▾"
  updateVisibility()
}

toggle.addEventListener("click", () => setExpanded(!expanded))
collapse.addEventListener("click", () => {
  setExpanded(false)
  const target = toggle.hidden ? list : toggle
  target.focus({ preventScroll: true })
  target.scrollIntoView({ block: "start" })
})

const resize = new ResizeObserver(updateVisibility)
function syncList() {
  const next = widget.querySelector(
    ".simple-comment-discussion > ul.comment-replies.is-root"
  )
  if (next !== list) {
    resize.disconnect()
    list = next
    if (list) {
      list.id = listId
      list.tabIndex = 0
      list.setAttribute("aria-label", "Threaded discussion")
      list.before(toggle)
      list.after(collapse)
      resize.observe(list)
    }
    setExpanded(false)
  } else {
    updateVisibility()
  }
}

new MutationObserver(syncList).observe(widget, {
  childList: true,
  characterData: true,
  subtree: true,
})
syncList()
