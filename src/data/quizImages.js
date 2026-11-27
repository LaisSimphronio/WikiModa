// Carrega sozinho as imagens de src/assets/quiz/q1, q2, q3 e q5 (em ordem alfabética: 01, 02, ... 10).
const files = import.meta.glob('../assets/quiz/*/*.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
});

export const quizImages = {};

Object.keys(files)
  .sort()
  .forEach((path) => {
    const folder = path.split('/').slice(-2)[0]; // ex.: "q1"
    (quizImages[folder] ||= []).push(files[path]);
  });