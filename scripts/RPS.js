let resetButtonElement = document.querySelector('.reset');
      function resetButton(){
        if(resetButtonElement.innerHTML === 'RESET DONE'){
        resetButtonElement.innerHTML = 'RESET SCORE';
        }
        resetButtonElement.classList.remove('reset-done');
      }
      let score = JSON.parse(localStorage.getItem('score')) || {
        wins: 0,
        losses: 0,
        ties: 0
      };
      function playGame(playerMove){
          const computerPickedMove = computerPicksMove();
          let result = '';
          if (computerPickedMove === 'Rock'){
            if(playerMove === 'Rock'){
              result = 'Tie';
            }else if(playerMove === 'Paper'){
              result = 'You Win';
            }else if(playerMove === 'Scissors'){
              result = 'You Lose';
            }
          }

          if (computerPickedMove === 'Paper'){
            if(playerMove === 'Rock'){
              result = 'You Lose';
            }else if(playerMove === 'Paper'){
              result = 'Tie';
            }else if(playerMove === 'Scissors'){
              result = 'You Win';
            }
          }

          if (computerPickedMove === 'Scissors'){
            if(playerMove === 'Rock'){
              result = 'You Win';
            }else if(playerMove === 'Paper'){
              result = 'You Lose';
            }else if(playerMove === 'Scissors'){
              result = 'Tie';
            }
          }

          if(result === 'You Win'){
            score.wins += 1;
          }else if(result === 'You Lose'){
            score.losses += 1;
          }else if(result === 'Tie'){
            score.ties += 1;
          }
          localStorage.setItem('score', JSON.stringify(score));

          document.querySelector('.result').innerHTML = result;
          document.querySelector('.versus').innerHTML = `You <img src="rps-images/${playerMove}-emoji.png" alt=""> <img src="rps-images/${computerPickedMove}-emoji.png" alt=""> Computer`;
          document.querySelector('.score').innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
        }


      function computerPicksMove(){
        let computerChoice = Math.random();
        let computerMove;
        if(computerChoice >= 0 && computerChoice < 1/3){
            computerMove = 'Rock';
        }else if(computerChoice >= 1/3 && computerChoice < 2/3){
            computerMove = 'Paper';
        }else if(computerChoice >= 2/3 && computerChoice < 1){
            computerMove = 'Scissors';
        }
        return computerMove;
      }