/**
 * Text Truncation with READ MORE/LESS functionality
 * Shows full text if under 7 lines, truncates with READ MORE link if over 7 lines
 */
document.addEventListener("DOMContentLoaded", () => {
  initTruncation();
  // Add window resize handler to recalculate
  window.addEventListener(
    "resize",
    debounce(() => {
      initTruncation();
    }, 250)
  );
});

// Debounce function to prevent excessive recalculation on resize
function debounce(func, wait) {
  let timeout;
  return function () {
    clearTimeout(timeout);
    timeout = setTimeout(func, wait);
  };
}

function initTruncation() {
  // Initialize single-line truncation elements
  const singleElements = document.querySelectorAll(".truncate-single");
  singleElements.forEach(setupSingleTruncation);

  // Initialize multi-line truncation elements
  const multiElements = document.querySelectorAll(".truncate-multi");
  multiElements.forEach(setupMultiTruncation);
}

function setupSingleTruncation(element) {
  // Keep single line behavior similar for now
  const computedStyle = window.getComputedStyle(element);
  const lineHeight = parseInt(computedStyle.lineHeight) || 24;

  element.style.overflow = "hidden";
  element.style.whiteSpace = "nowrap";
  element.style.textOverflow = "ellipsis";
  element.style.height = lineHeight + "px";
}

function setupMultiTruncation(element) {
  // Get exact line height from computed style
  const computedStyle = window.getComputedStyle(element);
  const lineHeight = parseInt(computedStyle.lineHeight) || 24;
  const maxLines = 7;

  // Store original content
  const originalContent = element.textContent.trim();

  // Create a temporary clone to measure full height
  const tempClone = element.cloneNode(true);
  tempClone.style.position = "absolute";
  tempClone.style.visibility = "hidden";
  tempClone.style.height = "auto";
  tempClone.style.width = element.offsetWidth + "px";
  tempClone.style.display = "block";
  tempClone.style.webkitLineClamp = "unset";
  tempClone.style.overflow = "visible";
  document.body.appendChild(tempClone);

  const fullHeight = tempClone.offsetHeight;
  const maxHeight = maxLines * lineHeight - 7; // Use your preferred adjustment

  document.body.removeChild(tempClone);

  // Check if content exceeds 7 lines
  if (fullHeight > maxHeight) {
    // Content is too long, needs truncation
    setupTruncatedContent(element, originalContent, maxHeight, fullHeight);
  } else {
    // Content fits in 7 lines, show it fully
    element.style.height = "auto";
    element.style.overflow = "visible";
  }
}

function setupTruncatedContent(
  element,
  originalContent,
  maxHeight,
  fullHeight
) {
  // Create wrapper for content and read more link
  element.innerHTML = `
    <div class="truncated-content">${originalContent}</div>
    <div class="read-more-link">
      <span class="read-more-text">READ MORE</span>
    </div>
  `;

  const contentDiv = element.querySelector(".truncated-content");
  const readMoreDiv = element.querySelector(".read-more-link");
  const readMoreText = element.querySelector(".read-more-text");

  // Set up initial truncated state
  contentDiv.style.overflow = "hidden";
  contentDiv.style.display = "-webkit-box";
  contentDiv.style.webkitBoxOrient = "vertical";
  contentDiv.style.webkitLineClamp = "7";
  contentDiv.style.height = maxHeight + "px";

  let isExpanded = false;

  // Add click handler
  readMoreDiv.addEventListener("click", () => {
    if (!isExpanded) {
      // Expand
      contentDiv.style.webkitLineClamp = "unset";
      contentDiv.style.height = "auto";
      readMoreText.textContent = "READ LESS";
      isExpanded = true;
    } else {
      // Collapse
      contentDiv.style.webkitLineClamp = "7";
      contentDiv.style.height = maxHeight + "px";
      readMoreText.textContent = "READ MORE";
      isExpanded = false;
    }
  });
}
