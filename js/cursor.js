export function initCursor() {
  const cursor = document.getElementById("cursor");
  const vChar = cursor.querySelector(".v-char");
  const eChar = cursor.querySelector(".e-char");
  const wChar = cursor.querySelector(".w-char");
  const dChar = cursor.querySelector(".d-char");
  const hoverLabel = cursor.querySelector(".hover-label");

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  // Smooth positions
  let posV = { x: mouseX, y: mouseY };
  let posE = { x: mouseX, y: mouseY };
  let posW = { x: mouseX, y: mouseY };
  let posD = { x: mouseX, y: mouseY };

  let isHovering = false;
  let lastTime = 0;

  // Velocity tracking
  let prevMouseX = mouseX;
  let prevMouseY = mouseY;
  let velocity = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Detect interactive elements
  const interactives = document.querySelectorAll("[data-cursor]");
  interactives.forEach((el) => {
    el.addEventListener("mouseenter", (e) => {
      isHovering = true;
      const label = el.getAttribute("data-cursor");

      // Hide trail letters
      gsap.to([eChar, wChar, dChar], {
        opacity: 0,
        duration: 0.2,
        overwrite: true,
      });

      // Show label offset from center
      hoverLabel.textContent = label.replace("V ", "");
      gsap.to(hoverLabel, {
        opacity: 1,
        x: 20,
        y: 15,
        duration: 0.3,
        overwrite: true,
      });

      // Scale V
      gsap.to(vChar, { scale: 1.2, duration: 0.3, overwrite: true });
    });

    el.addEventListener("mouseleave", () => {
      isHovering = false;

      // Hide label
      gsap.to(hoverLabel, {
        opacity: 0,
        x: 10,
        y: 10,
        duration: 0.2,
        overwrite: true,
      });

      // Reset V
      gsap.to(vChar, { scale: 1, duration: 0.3, overwrite: true });
    });
  });

  function render(time) {
    // Calculate pointer velocity
    const dx = mouseX - prevMouseX;
    const dy = mouseY - prevMouseY;
    const currentSpeed = Math.sqrt(dx * dx + dy * dy);

    velocity += (currentSpeed - velocity) * 0.35;

    prevMouseX = mouseX;
    prevMouseY = mouseY;

    // Dynamic follow speed: faster pointer = less lag
    const followSpeed = Math.min(1, 0.65 + velocity * 0.08);

    // Main V cursor follows the pointer quickly
    posV.x += (mouseX - posV.x) * followSpeed;
    posV.y += (mouseY - posV.y) * followSpeed;

    // Trail letters retain smooth staggered movement
    const trailSpeed = Math.min(0.65, 0.35 + velocity * 0.008);

    posE.x += (posV.x - posE.x) * trailSpeed;
    posE.y += (posV.y - posE.y) * trailSpeed;

    posW.x += (posE.x - posW.x) * trailSpeed;
    posW.y += (posE.y - posW.y) * trailSpeed;

    posD.x += (posW.x - posD.x) * trailSpeed;
    posD.y += (posW.y - posD.y) * trailSpeed;

    // Update cursor position
    gsap.set(cursor, {
      x: posV.x,
      y: posV.y,
      xPercent: 0,
      yPercent: 0,
    });

    if (!isHovering) {
      // Velocity-based trail visibility
      const opE = velocity > 2 ? Math.min(1, (velocity - 2) / 10) : 0;

      const opW = velocity > 5 ? Math.min(1, (velocity - 5) / 15) : 0;

      const opD = velocity > 10 ? Math.min(1, (velocity - 10) / 20) : 0;

      gsap.set(eChar, {
        opacity: opE,
        x: posE.x - posV.x - 20,
      });

      gsap.set(wChar, {
        opacity: opW,
        x: posW.x - posV.x - 40,
      });

      gsap.set(dChar, {
        opacity: opD,
        x: posD.x - posV.x - 60,
      });
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
}
