import { v4 as uuidv4 } from 'uuid';

const validateDistance = /^\d+\.?\d*$/;

export default function FormStep({ form, setForm, addResult }) {

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.date || !validateDistance.test(form.distance)) return;

    addResult({ ...form, id: uuidv4() });
    setForm({ date: '', distance: '' });
  }

  return (
    <form className={'form-step'} onSubmit={handleSubmit}>
      <div className={'input-date-box'}>
        <label className={'input-date-label'} htmlFor={'input-date'}>Дата</label>
        <input
          type="date"
          className={'input-date'}
          id={'input-date'}
          name={'date'}
          value={form.date}
          onChange={handleInputChange} />
      </div>
      <div className={'input-distance-box'}>
        <label className={'input-distance-label'} htmlFor={'input-distance'}>Пройдено км</label>
        <input
          className={'input-distance'}
          id={'input-distance'}
          name={'distance'}
          value={form.distance}
          onChange={handleInputChange} />
      </div>
      <div className={'from-btn'}>
        <button className={'from-btn-sub'}>OK</button>
      </div>
    </form>
  )
}
