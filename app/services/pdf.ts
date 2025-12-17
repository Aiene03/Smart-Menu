import { Menu } from '../components/MenuDisplay';

export const generateMenuHtml = (menu: Menu): string => {
  const getCourseHtml = (courseName: string, recipe: any) => {
    if (!recipe) return '';
    return `
      <div class="course">
        <h2>${courseName.charAt(0).toUpperCase() + courseName.slice(1)}</h2>
        <div class="recipe">
          <h3>${recipe.name}</h3>
          <p>${recipe.description}</p>
          <h4>Ingredients:</h4>
          <ul>
            ${recipe.ingredientDetails.map((ingredient: string) => `<li>${ingredient}</li>`).join('')}
          </ul>
          <h4>Instructions:</h4>
          <ol>
            ${recipe.instructions.map((instruction: string) => `<li>${instruction}</li>`).join('')}
          </ol>
        </div>
      </div>
    `;
  };

  const html = `
    <html>
      <head>
        <style>
          body {
            font-family: sans-serif;
            margin: 20px;
          }
          h1 {
            text-align: center;
            color: #F97316;
          }
          .course {
            margin-bottom: 20px;
            border: 1px solid #ddd;
            padding: 15px;
            border-radius: 10px;
          }
          .course h2 {
            color: #333;
            border-bottom: 2px solid #F97316;
            padding-bottom: 5px;
          }
          .recipe {
            margin-left: 15px;
          }
          .recipe h3 {
            color: #555;
          }
          .recipe p {
            color: #777;
          }
          .recipe ul, .recipe ol {
            padding-left: 20px;
          }
        </style>
      </head>
      <body>
        <h1>Your Smart Menu</h1>
        ${getCourseHtml('appetizer', menu.appetizer)}
        ${getCourseHtml('soup', menu.soup)}
        ${getCourseHtml('main', menu.main)}
        ${getCourseHtml('dessert', menu.dessert)}
        ${getCourseHtml('drink', menu.drink)}
      </body>
    </html>
  `;
  return html;
};
