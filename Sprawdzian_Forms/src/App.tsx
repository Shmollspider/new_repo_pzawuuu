import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react';

interface GuestItemProps{
  id:number,
  nameo:string
}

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

function App() {
  const [Lista_osob, setListaOsob] = useState(initialGuests);
  const [isOpen, setIsOpen] = useState(false);
  const [error_for_names, seterror_name] = useState(["Nie Podałeś Imienia!"]);
  const [error_for_mail, seterror_mail] = useState(["Nie Podałeś Maila!"]);
  const [error_for_phone, set_err_phone] = useState(["Nie podano Telefonu!"]);
  const [error_for_rodzaj, set_error_rodzaj] = useState(["Nie wybrałeś nic"])
  const [name, setName] = useState('');
  const [mail, setMail] = useState('');
  const [phone, setNumer] = useState('');
  const [rodzaj, setrodzaj] = useState('');
  const ilosc_osob = Lista_osob.length;
  const miejsca_puste = 10 -ilosc_osob;
  if (ilosc_osob >= 10) {
    setIsOpen(true);
  }

  function GuestItem({ id, nameo }: GuestItemProps) {
  const guest = Lista_osob.find((guest) => guest.id === id);
  const temp_name = nameo.split(" ");
  const inicjały = temp_name.at(0)?.at(0);
  const inicjały1 = temp_name.at(1)?.at(0);
  var proper_inicjaly = "";
  if (inicjały != undefined && inicjały1 != undefined) {
    proper_inicjaly = inicjały+ inicjały1;
  }

  for (let index = 0; index < temp_name.length; index++) {
    const element = temp_name[index];
    console.log(element);
  }
  
  if (!guest) return null;
  return (
    <div>
      <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="guest-avatar">
                      {proper_inicjaly}
                    </div>

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                          {guest.name}
                      </div>
                      <div className="small text-secondary">
                        {guest.email}
                      </div>
                      <div className="small text-secondary">
                        {guest.phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        {guest.ticketType}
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
    </div>
  );
}
  function validation_of_name(){
    const temp_errors = [];
    if (name == " ") {
      temp_errors.push("Nie Podałeś Imienia!")
    }
    if (name.length<3) {
      temp_errors.push("Imie Za Krótkie!")
    }
    seterror_name(temp_errors)
  }
  function val_mail(){
    const temp_e = [];
    if (mail.length < 0) {
      temp_e.push("nie ma maila");
    }
    seterror_mail(temp_e)
  }
  function val_phone(){
    const er_phone = [];
    const cos = phone.split(" ");
    var numer_true = "";
    for (let index = 0; index < cos.length; index++) {
      const element = cos[index];
      numer_true += element;
    }
    
    if(numer_true.length != 8){
      if (phone.length != 11) {
        er_phone.push("Numer Telefonu Nie Prawidłowy!")
      }
    }
    if(numer_true.length == 11){
      const wiem_ze_zle = numer_true.split("");
      const no1 = wiem_ze_zle.at(0);
      const no2 = wiem_ze_zle.at(1);
      const no3 = wiem_ze_zle.at(2);
      var sprawdzenie = no1 + no2 + no3;
      if (sprawdzenie != "+48") {
        er_phone.push("Numer Telefonu Nie Prawidłowy [12 a nie ma +48]!")
      }
    }
    set_err_phone(er_phone)
  }
  function val_select(){
    const temp = [];
    if (rodzaj == "") {
      temp.push("Wybierz Rodzaj");
    }
    else{
      temp.push("");
    }
    set_error_rodzaj(temp);
  }
  function Przesyl(){
    if (error_for_mail.length == 0&&error_for_names.length == 0 && error_for_phone.length == 0 && error_for_rodzaj.length ==0) {
      console.log("thats how far i went")
    }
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
            Świerczyńska Alicja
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
                {ilosc_osob} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {miejsca_puste}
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
                  {isOpen ? "Rejestracja zamknięta" : "Rejestracja otwarta"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form onSubmit={(e) => {e.preventDefault(); Przesyl();}}>

                <div className="mb-3">
                  <label className="form-label" htmlFor="name">
                    Imię i nazwisko
                  </label>
                  <input type="text" className="form-control is-invalid" id='name' placeholder="Jan Kowalski" value={name} onChange={(e)=> { setName(e.target.value), validation_of_name()} }/>
                  <div className="invalid-feedback">
                    {error_for_names.map(er => <>{er} <br /></>)}
                  </div>
                </div>
                <div  className="mb-3">
                  <label htmlFor="email" className="form-label">
                    Adres e-mail
                  </label>
                  <input type="email" className="form-control is-invalid" id='email' placeholder="email" value={mail} onChange={(e)=>  {setMail(e.target.value), val_mail() }}/>
                  <div className="invalid-feedback">
                    {error_for_mail.map(er => <>{er} <br /></>)}
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="phoneNo" className="form-label" >
                    Numer telefonu
                  </label>
                  <input type="text" className="form-control is-invalid" id="phoneNo" placeholder="Numer" value={phone} onChange={(e)=> { setNumer(e.target.value), val_phone()} }/>
                  <div className="invalid-feedback">
                    {error_for_phone.map(er => <>{er} <br /></>)}
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="ticketType" className="form-label" >
                    Rodzaj Biletu
                  </label>
                  <select className="form-control is-invalid" name="ticketType" id="ticketType" value={rodzaj} onChange={(e) => {setrodzaj(e.target.value), val_select}}>
                      <option value="">Wybierz Rodzaj</option>
                      <option value="Standard">Standard</option>
                      <option value="Student">Student</option>
                      <option value="VIP">VIP</option>
                      <option value="Premium">Premium</option>
                      <option value="Speaker">Speaker</option>
                </select>
                  <div className="invalid-feedback">
                    {error_for_rodzaj.map(er => <>{er} <br /></>)}
                  </div>
                </div>


                {/* TODO: Registration form */}

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                >
                  Dodaj uczestnika
                </button>

              </form>
            </section>
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">

              <div className="d-flex justify-content-between
                            align-items-center mb-3">

                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>

                <span className="badge bg-primary">
                  {ilosc_osob} uczestników
                </span>

              </div>


              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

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

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {/* <!-- GUEST 1 --> */}
                <article className="list-group-item px-0 py-3">

                  <div>
                    {Lista_osob.map((g)=> (<GuestItem key={g.id} id={g.id} nameo={g.name}/>))}
                  </div>

                </article>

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
