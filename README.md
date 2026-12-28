<a href="https://yoosef-rashad.github.io/">
  <img src="./assets/images/social.jpg" width="100%" alt="Youssef Rashad — Junior .NET Backend Developer. Open my portfolio">
</a>

<p align="center">
  <strong><a href="https://yoosef-rashad.github.io/">View portfolio ↗</a></strong>
  &nbsp; · &nbsp;
  <a href="https://yoosef-rashad.github.io/#skills">Tech stack</a>
  &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/yoosef-rashad">LinkedIn</a>
  &nbsp; · &nbsp;
  <a href="mailto:yoosefslim@gmail.com">Email me</a>
</p>

I’m Youssef, a backend developer based in **Cairo, Egypt**. I build REST APIs with **C# and ASP.NET Core** and design relational databases in **SQL Server**.

## Three APIs, three design questions

<table>
  <tr>
    <td align="center" width="110"><img src="./assets/images/commerce-380.webp" width="82" alt=""></td>
    <td>
      <strong><a href="https://yoosef-rashad.github.io/#commerce-study">E-Commerce REST API ↗</a></strong><br>
      How can a customer update their cart while only authorized users can change the catalog?<br><br>
      <code>JWT</code> <code>Role-based access</code> <code>EF Core</code>
    </td>
  </tr>
  <tr>
    <td align="center"><img src="./assets/images/tasks-380.webp" width="82" alt=""></td>
    <td>
      <strong><a href="https://yoosef-rashad.github.io/#tasks-study">Task Management API ↗</a></strong><br>
      Where should the rules for changing a task’s status live if a repository handles database queries?<br><br>
      <code>Repository pattern</code> <code>EF Core</code> <code>SQL Server</code>
    </td>
  </tr>
  <tr>
    <td align="center"><img src="./assets/images/portal-380.webp" width="82" alt=""></td>
    <td>
      <strong><a href="https://yoosef-rashad.github.io/#portal-study">Student Portal API ↗</a></strong><br>
      How do you link students to multiple courses without duplicating their personal details?<br><br>
      <code>SQL Server</code> <code>Normalization</code> <code>Enrollment</code>
    </td>
  </tr>
</table>

## Inside the portfolio

On the [interactive diagram](https://yoosef-rashad.github.io/#home), select **REST API**, **C# Logic** or **SQL Server** to explore each layer of a request. Open any case study to follow the workflow and see how I approached the design question.

<details>
<summary><strong>Run and maintain the site</strong></summary>

GitHub Pages serves this repository directly from the root of `main`. The site uses HTML, CSS and JavaScript with no build step.

From the repository root, run

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Open [localhost:3000](http://localhost:3000/). Clipboard actions require localhost or HTTPS.

| File | What to edit |
| --- | --- |
| `index.html` | Portfolio copy, case studies, metadata and SVG paths |
| `style.css` | Typography, responsive layout and themes |
| `assets/motion.css` | Animation timing and keyframes |
| `main.js` | Navigation, dialogs, theme and motion preferences |

Before publishing, run `node --check main.js` and `git diff --check`. Test both themes, reduced motion, keyboard navigation and direct case-study links. Keep the study IDs stable so shared links keep working.

Geist and IBM Plex Mono are self-hosted under the [Geist](./assets/fonts/geist-license.txt) and [IBM Plex Mono](./assets/fonts/mono-license.txt) licenses. Technology icons come from [Devicon](https://devicon.dev/) under the [MIT license](./assets/icons/license.txt).

</details>
