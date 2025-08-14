import formatDate from './formatDate';

export default function ResultStep({ results, handleRemove, handleEdit }) {
  return (
    <ul className={'results-steps-list'}>
      {results.map((result) =>
        <li className={'steps-box'} key={result.id}>
          <div className={'steps-date'}>{formatDate(result.date)}</div>
          <div className={'steps-distance'}>{result.distance}</div>
          <div className={'steps-actions results-actions'}>
            <button
              className={'results-btn btn-edit'}
              onClick={() => handleEdit(result)}
            >
            </button>
            <button
              className={'results-btn btn-remove'}
              onClick={() => handleRemove(result.date)}
            >
            </button>
          </div>
        </li>
      )}
    </ul>
  )

}