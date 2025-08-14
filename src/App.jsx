import './App.css';
import FormStep from './components/formStep';
import ResultStep from './components/tableStep';
import { useState } from "react";

function sortDate(resultsList) {
  return resultsList.sort((a, b) => {
    return new Date(b.date) - new Date(a.date);
  });
}

function App() {
  const
    [results, setResults] = useState([]),
    [form, setForm] = useState({ date: '', distance: '' }),
    [isEdit, setIsEdit] = useState(false);

  const addResult = (result) => {
    if (isEdit) setIsEdit(false);
    if (results.some((item) => item.date === result.date)) {
      setResults((prevResults) => prevResults.map((prevResult) => {
        if (prevResult.date === result.date) {
          if (isEdit) return result;
          return {
            date: prevResult.date,
            distance: parseFloat(prevResult.distance) + parseFloat(result.distance)
          };
        }

        return prevResult;
      })
      )
      return;
    }

    setResults((prevResults) => sortDate([...prevResults, result]));
  }

  const handleRemove = (date) => {
    setResults(results.filter((result) => result.date !== date));
  }

  const handleEdit = (date) => {
    setForm(date);
    setIsEdit(true);
  }
  return (
    <>
      <div className={'container'}>

        <div className={'steps'}>
          <FormStep form={form} setForm={setForm} addResult={addResult} />
          {results.length === 0 ? null :
            <div className={'steps-results'}>
              <header className={'steps-box'}>
                <div className={'steps-date'}>Дата</div>
                <div className={'steps-distance'}>Пройдено км</div>
                <div className={'steps-actions'}>Действия</div>
              </header>
              <ResultStep results={results} handleRemove={handleRemove} handleEdit={handleEdit} />
            </div>
          }
        </div>
      </div >
    </>
  )
}

export default App
