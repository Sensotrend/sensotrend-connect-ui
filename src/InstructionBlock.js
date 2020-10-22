import React, { Fragment, useState, useContext } from 'react';

function InstructionBlock( {instructionText, questionsAndAnswers, questionAnswerOnly = false, 
  isPrinting = false, helpOpen = false, restContent = null, QATitle = null} ) {

  const [showHelp,setShowHelp] = useState(questionAnswerOnly);
  const onClick = () => setShowHelp(!showHelp)
  return (
    <Fragment>
      { questionAnswerOnly ?  // If only QA, show title text, otherwise null. NOT USED (yet).
          QATitle
        :
          null
      }
      { !questionAnswerOnly ? // If this is InstructionBlock is not QA-only, show instruction text as well.
        <div className="instructionTextContainer">
          <span onClick={onClick} className="question-helper">🙋❔</span>
          {instructionText}
        </div>
      :
        null
      }
      { !questionAnswerOnly && isPrinting ?  // If printing, refer to the end of the document (pdf or print)
        <p style={{fontSize:"0.8em", color:"gray", fontStyle:"italic"}}>Jumissa? Katso apua ohjeen lopusta (Kysymys & Vastaus -osio, kohta <span className="fillMe"></span>)</p>  
        :
        showHelp ? // If not printing, and showHelp has been toggled, show help box
        <div  className="question-helper-details">
          { Object.entries(questionsAndAnswers)
            .map(([key, value]) => {
                return (
                  <details key={key} open={questionAnswerOnly} >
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
        null // if not printing, and showHelp hasn't been toggled
      }
      { !questionAnswerOnly ?
        restContent
      :
        null
      }
              
    </Fragment>
  )
}

export default InstructionBlock;