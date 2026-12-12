(() => {
  "use strict";

  const content = window.portfolio;
  if (!content) return;

  const setText = (selector, value) => {
    document.querySelector(selector).textContent = value;
  };
  const element = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  // Support both GitHub project subpaths and opening index.html directly.
  // Only actual configured links are displayed; blank links stay hidden.
  const validLink = (value) => {
    if (!value || !value.trim()) return null;
    try {
      const url = new URL(value, document.baseURI);
      if (["https:", "http:"].includes(url.protocol)) return url.href;
      if (url.protocol === "file:" && !/^[a-z][a-z\d+.-]*:/i.test(value)) return url.href;
    } catch { /* An incomplete URL should not create a broken button. */ }
    return null;
  };

  const projectLink = (label, href, className) => {
    const link = element("a", className, label);
    link.href = href;
    link.append(element("span", "link-arrow", "↗"));
    link.lastChild.setAttribute("aria-hidden", "true");
    if (new URL(href).origin !== window.location.origin) link.rel = "noopener noreferrer";
    return link;
  };

  document.querySelectorAll("[data-name]").forEach((node) => { node.textContent = content.name; });
  document.title = `${content.name} — Projects & Research`;
  document.querySelector('meta[name="description"]').content = `${content.name} — ${content.introduction}`;
  setText("#introduction", content.introduction);
  setText("#about-lead", content.about.heading);
  setText("#about-description", content.about.description);
  setText("#about-note", content.about.note);
  setText("#contact-description", content.contact.description);
  setText("#year", new Date().getFullYear());
  document.querySelector(".work-note").hidden = !content.showWorkInProgressNote;
  document.querySelector("#interests").replaceChildren(
    ...content.about.interests.map((interest) => element("span", "", interest)),
  );

  const contactLinks = [];
  const email = content.contact.email.trim();
  if (/^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email)) {
    contactLinks.push(projectLink("Say hello", `mailto:${email}`, "button button-primary"));
  }
  const github = validLink(content.contact.github);
  if (github) contactLinks.push(projectLink("GitHub", github, "button button-secondary"));
  if (contactLinks.length) document.querySelector("#contact-actions").replaceChildren(...contactLinks);

  const dialog = document.querySelector("#project-dialog");
  let lastTrigger = null;

  const openProject = (project, trigger) => {
    lastTrigger = trigger;
    setText("#dialog-category", `${project.number} / ${project.category}`);
    setText("#dialog-title", project.title);
    setText("#dialog-summary", project.summary);
    setText("#dialog-status", project.status);
    document.querySelector("#dialog-status").hidden = !project.status;
    document.querySelector("#dialog-meta").replaceChildren(...project.metadata.map((item) => {
      const group = element("div");
      group.append(element("dt", "", item.label), element("dd", "", item.value));
      return group;
    }));
    document.querySelector("#dialog-details").replaceChildren(...project.sections.map((item) => {
      const section = element("section");
      section.append(element("h3", "", item.title), element("p", "", item.text));
      return section;
    }));
    const links = project.links.flatMap((item) => {
      const href = validLink(item.url);
      return href ? [projectLink(item.label, href, "button button-primary")] : [];
    });
    document.querySelector("#dialog-links").replaceChildren(...links);
    document.querySelector("#dialog-links").hidden = !links.length;
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add("dialog-open");
  };

  document.querySelector("#project-grid").replaceChildren(...content.projects.map((project) => {
    const card = element("article", "project-card");
    const figure = element("div", `project-image theme-${project.theme}`);
    const image = element("img");
    image.src = project.image || project.placeholderImage;
    image.alt = project.image ? project.imageAlt : "";
    image.width = 640;
    image.height = 450;
    image.loading = "lazy";
    figure.append(image, element("span", "project-number", project.number));
    if (!project.image) figure.append(element("span", "image-caption", project.imageCaption));
    image.addEventListener("error", () => {
      // Keep the layout intact while a replacement screenshot is being added.
      image.hidden = true;
      if (!figure.querySelector(".image-caption")) {
        figure.append(element("span", "image-caption", "Project image coming soon"));
      }
    });

    const body = element("div", "project-card-body");
    const meta = element("div", "card-meta");
    meta.append(element("span", "", project.category), element("span", "platform", project.platform));
    const title = element("h3", "", project.title);
    title.id = `title-${project.id}`;
    card.setAttribute("aria-labelledby", title.id);
    const button = element("button", "project-button", "Explore project");
    button.type = "button";
    button.setAttribute("aria-label", `Explore ${project.title}`);
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "project-dialog");
    const arrow = element("span", "", "↗");
    arrow.setAttribute("aria-hidden", "true");
    button.append(arrow);
    button.addEventListener("click", () => openProject(project, button));
    body.append(meta, title, element("p", "project-summary", project.summary), button);
    card.append(figure, body);
    return card;
  }));

  document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    lastTrigger?.focus({ preventScroll: true });
  });
})();
