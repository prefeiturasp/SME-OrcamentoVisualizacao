var ghpages = require('gh-pages'); // mude para import se necessário, ou mantenha como script isolado do Node

ghpages.publish('dist', { // alterado de 'dist/web' para 'dist'
  repo: 'https://github.com/prefeiturasp/SME-OrcamentoVisualizacao.git'
}, function(err) {
  if (err) {
    console.log(err);
  } else {
    console.log('Deploy finalizado com sucesso!');
  }
});