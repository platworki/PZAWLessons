import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState, type ChangeEvent } from 'react';

const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phone: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phone: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phone: "+48603123456",
    ticketType: "student",
  },
];

interface GuestProps {
  id: number,
  name: string,
  email: string,
  phone: string,
  ticketType: string
}

interface FormErrors {
  name: string
  email: string
  phone: string
  ticketType: string
}

const emptyErrors: FormErrors = {
  name: '',
  email: '',
  phone: '',
  ticketType: '',
}

function GuestItem (props: GuestProps) {
  return (
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="guest-avatar">
          {props.name.at(0)?.concat((props.name.split(' ')[1])[0])}
        </div>
        <div className="flex-grow-1">
          <div className="fw-semibold">
            {props.name}
          </div>
          <div className="small text-secondary">
            {props.email}
          </div>
          <div className="small text-secondary">
            {props.phone.slice(2)}
          </div>
        </div>
        <div className="text-end">
          <span className={(props.ticketType) === "vip" ? "badge bg-warning text-dark" : (props.ticketType) === "standard" ? "badge bg-primary" : "badge bg-success"}>
            {(props.ticketType) === "vip" ? (props.ticketType.toUpperCase()) : (props.ticketType.at(0)?.toUpperCase().concat(props.ticketType.slice(1)))}
          </span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
            >
              Usuń
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

interface addGuestProps{
  addGuest: (guest: GuestProps) => void;
}

function FormControl ({ addGuest }: addGuestProps){
  const [nameInput, setNameInput] = useState('');
  const [mailInput, setMailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [ticketTypeInput, setTicketTypeInput] = useState("");
  const [errors, setErrors] = useState<FormErrors>(emptyErrors);

  function handleSubmit (event: ChangeEvent){
    event.preventDefault();

    const newErrors: FormErrors = { ...emptyErrors }

    if(nameInput === "" || nameInput.length < 3 || nameInput.at(0)?.toUpperCase !== nameInput.at(0) || nameInput.split(" ")[1].at(0)?.toUpperCase !== nameInput.split(" ")[1].at(0)){
      newErrors.name = "Podaj poprawne imię i nazwisko."
    }

    setErrors(newErrors);
    const isValid =
      newErrors.name === '' &&
      newErrors.email === '' &&
      newErrors.phone === '' &&
      newErrors.ticketType === ''

    if (!isValid) {
      return
    }

    addGuest({
      id: Date.now(),
      name: nameInput,
      email: mailInput,
      phone: phoneInput,
      ticketType: ticketTypeInput
    });
    setNameInput('');
    setMailInput('');
    setPhoneInput('');
    setTicketTypeInput('');
  }

  return (
    <div className="col-lg-4">
      <section className="card shadow-sm p-4">
        <h2 className="h5 fw-bold mb-3">
          Dodaj uczestnika
        </h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">
              Imię i nazwisko
            </label>
            <input
              id='name'
              type="text"
              className={'form-control' + (errors.name ? ' is-invalid' : '')}
              placeholder="Jan Kowalski"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
            />
            {errors.name ? (
            <div className="invalid-feedback">
              Podaj poprawne imię i nazwisko.
            </div>) : (<div></div>)
            }
            
          </div>

          <div className="mb-3">
            <label className="form-label">
              Adres e-mail
            </label>
            <input
              id='email'
              type="text"
              className="form-control is-invalid"
              placeholder="jan@example.com"
              value={mailInput}
              onChange={(e) => setMailInput(e.target.value)}
            />
            <div className="invalid-feedback">
              Podaj poprawny adres e-mail.
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Numer telefonu
            </label>
            <input
              id='phoneNo'
              type="text"
              className="form-control is-invalid"
              placeholder="501123456"
              value={phoneInput}
              onChange={(e) => setPhoneInput((e.target.value.at(0) === "+") ? e.target.value : "+48".concat(e.target.value))}
            />
            <div className="invalid-feedback">
              Podaj poprawny numer telefonu.
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">
              Rodzaj biletu
            </label>
            <select className="form-select" 
              value={ticketTypeInput} 
              onChange={(e) => setTicketTypeInput(e.target.value)}
            >
              <option value="">Wybierz rodzaj biletu</option>
              <option value="standard">Standard</option>
              <option value="student">Student</option>
              <option value="vip">VIP</option>
              <option value="premium">Premium</option>
              <option value="speaker">Speaker</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
          >
            Dodaj uczestnika
          </button>
        </form>
      </section>
    </div>
  )
}

function App() {
  const [guestList, setGuestList] = useState<GuestProps[]>(initialGuests);

  function addGuest (newGuest: GuestProps){
    setGuestList([...guestList, newGuest]);
  }

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {guestList.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10-guestList.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <FormControl addGuest={addGuest}/>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {guestList.length} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div>


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">
                {guestList.map((guest,index) => (
                  <GuestItem key={index} id={guest.id} name={guest.name} email={guest.email} phone={guest.phone} ticketType={guest.ticketType}/>
                ))}
              </div>


              {/* <!-- EMPTY STATE --> */}
              <div className="text-center text-secondary py-4 d-none">
                Brak uczestników spełniających kryteria wyszukiwania.
              </div>

            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
