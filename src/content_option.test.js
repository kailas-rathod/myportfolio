import { achievements, contactConfig, dataportfolio, skills, socialprofils, worktimeline } from "./content_option";

describe("portfolio content quality", () => {
  test("uses the confirmed professional role and employer", () => {
    expect(worktimeline).toEqual([
      expect.objectContaining({
        jobtitle: "Mobile Application Developer",
        where: "Shapoorji Pallonji Finance Private Limited",
        date: "July 2021 – Present",
      }),
    ]);
  });

  test("includes the confirmed technical skills", () => {
    const skillNames = skills.map((skill) => skill.name);
    expect(skillNames).toEqual(
      expect.arrayContaining([
        "React Native",
        "React",
        "JavaScript",
        "TypeScript",
        "Redux",
        "REST API Integration",
      ])
    );
  });

  test("publishes the confirmed email and professional profiles", () => {
    expect(contactConfig.YOUR_EMAIL).toBe("kailas.rathod@yahoo.com");
    expect(socialprofils.github).toBe("https://github.com/kailas-rathod");
    expect(socialprofils.linkedin).toBe("https://linkedin.com/in/kailas-rathod");
  });

  test("publishes the user-confirmed application and project achievements", () => {
    expect(achievements).toEqual([
      { value: "30+", label: "Applications built and live" },
      { value: "17+", label: "Projects worked on" },
      { value: "5+", label: "Years of professional experience" },
    ]);
  });

  test("does not expose an unconfirmed phone number", () => {
    expect(contactConfig.YOUR_FONE).toBeUndefined();
  });

  test("keeps the home and portfolio project showcase grounded in the same source records", () => {
    expect(dataportfolio).toHaveLength(3);
    dataportfolio.forEach((project) => {
      expect(project.title).toBeTruthy();
      expect(project.description).toBeTruthy();
      expect(project.tags.length).toBeGreaterThan(0);
      expect(project.link).toMatch(/^https:\/\//);
      expect(project.linkLabel).toBeTruthy();
    });
  });
});
