const URL_JSON = "https://gist.githubusercontent.com/pachecoisabella/7fcfaae415ce9a00c9567f88f6f86dc4/raw/ec7b042064d303a80f95588cbdce8a21be0c9da0/dados.json";


fetch(URL_JSON)
  .then(response => {
    if (!response.ok) {
      throw new Error("Erro ao buscar o JSON");
    }
    return response.json();
  })
  .then(data => {
    const relatorio = data.paginaRelatorio;

    
    const ctxBarras = document.getElementById("graficoBarras").getContext("2d");
    new Chart(ctxBarras, {
      type: "bar",
      data: {
        labels: relatorio.graficoBarras.dados.map(item => item.categoria),
        datasets: [
          {
            label: "Valor orçado",
            data: relatorio.graficoBarras.dados.map(item => item.orcado),
            backgroundColor: "#4a90e2"
          },
          {
            label: "Valor gasto",
            data: relatorio.graficoBarras.dados.map(item => item.gasto),
            backgroundColor: "#d0021b"
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: "right",
            labels: {
              boxWidth: 15,
              color: "#333"
            }
          },
          title: {
            display: false
          }
        },
        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    });

    
    const ctxPizza = document.getElementById("graficoPizza").getContext("2d");
    new Chart(ctxPizza, {
      type: "doughnut",
      data: {
        labels: relatorio.graficoPizza.dados.map(item => item.categoria),
        datasets: [
          {
            data: relatorio.graficoPizza.dados.map(item => item.gasto),
            backgroundColor: ["#243BFF", "#6C85FF", "#9CB5FF", "#C7D4FF"]
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: "right",
            labels: {
              boxWidth: 15
            }
          },
          title: {
            display: false
          }
        }
      }
    });

    
    document.getElementById("textoBarras").textContent =
      "Este relatório apresenta a comparação entre o valor orçado e o valor efetivamente gasto pelo usuário em cada categoria.";

    document.getElementById("textoPizza").textContent =
      "Este relatório apresenta a distribuição percentual dos gastos por categoria, permitindo visualizar onde se concentram as despesas.";

  })
  .catch(error => {
    console.error("Erro ao carregar o JSON:", error);
    alert("Não foi possível carregar os dados do relatório.");
  });