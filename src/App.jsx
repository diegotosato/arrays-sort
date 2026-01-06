function App() {
  /*
  Scrivi una funzione che prenda in ingresso un array di 20 numeri e crei due nuovi array:
  uno con i numeri pari, uno con i dispari. Mostra entrambi gli array e le loro somme.
  */

  //primo numero
  const numbers = []

  for (let i = 0; i < 20; i++) {
    const rndNumb = Number(Math.floor(Math.random() * 100))
    if (!numbers.includes(rndNumb)) {
      numbers.push(rndNumb)
    } else {
      i--
    }
  }
  numbers.sort(function (a, b) { return a - b })



  const evenNumbers = []
  const oddNumbers = []

  function sort(array) {
    const even = array.filter(number => (number % 2 === 0) && evenNumbers.push(number))
    const odd = array.filter(number => (number % 2 !== 0) && oddNumbers.push(number))
  }

  sort(numbers)




  function handleSum(array) {
    let first = array[0]
    for (let i = 1; i < array.length; i++) {
      first = first + i
    }
    return first
  }


  return (
    <>
      <h1>Array Sort</h1>
      <h3>Original Array</h3>
      {
        numbers.map(num => <span key={num}>{num}, </span>)
      }

      <br />
      <br />

      <h3>Even numbers</h3>
      {
        evenNumbers.map(num => <span key={num}>{num}, </span>)
      }
      <h3>Somma dei numeri</h3> {handleSum(evenNumbers)}

      <br />
      <br />

      <h3>Odd numbers</h3>
      {
        oddNumbers.map(num => <span key={num}>{num}, </span>)
      }
      <h3>Somma dei numeri</h3> {handleSum(oddNumbers)}
      <br />
      <br />




    </>
  )
}

export default App
