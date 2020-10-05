import React, { Fragment, Children } from 'react';

function InstructionBlock( {instructionText, questionsAndAnswers} ) {
  const [showHelp,setShowHelp] = React.useState(false);
  const onClick = () => setShowHelp(!showHelp)
  return (
    <Fragment>
      <div className="instructionTextContainer">
        <span onClick={onClick} className="question-helper">🙋❔</span>
        {instructionText}
      </div>
      
      { showHelp ? 
        <div  className="question-helper-details">
          { Object.entries(questionsAndAnswers)
            .map(([key, value]) => {
                return (
                  <details key={key}>
                    <summary>
                      {key}
                    </summary>
                    <p>
                      {value}
                    </p>
                  </details>
                )
              })
            }
        </div>  
        : 
        null 
      }      
    </Fragment>
  )
}

export default InstructionBlock;