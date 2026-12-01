import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react';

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
interface guest {
    id: number,
    name: string,
    email: string,
    phone: string,
    ticketType: string
}
function Error(error:string){
return(
    <p>{error}</p>
);
}
function Guest(guest: guest) {
    let ticket = "";
    if (guest.ticketType == "standard") {
        ticket = <span className="badge bg-primary">Standard</span>;
    }
    else if (guest.ticketType == "vip") {
        ticket = <span className="badge bg-warning text-dark">VIP</span>;
    }
    else if (guest.ticketType == "student") {
        ticket = <span className="badge bg-success">Student</span>;
    }
    let name = guest.name.split(" ");
    let initials = "";
    for (let i = 0; i < name.length; i++) {
        initials += name[i][0];
    }
    return (
        <article className="list-group-item px-0 py-3" key={guest.id}>
            <div className="d-flex align-items-center gap-3">
                <div className="guest-avatar">
                    {initials}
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
                    {ticket}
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
function App() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phoneNo: "",
        ticketType: ""
    });
    const [guests, setGuests] = useState(initialGuests);
    const [errors, setErrors] = useState([]);
    const [filter,setFilter] = useState("");
    function HandleChange(event) {
        const { id, value } = event.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    }
    function HandleSubmit(event) {
        event.preventDefault();
        const guestsCopy = [...guests];
        const formErrors = [];
        console.log(formData);
        let name = formData.name.trim().split(" ");
        if (formData.name.trim().length <= 0) {
            formErrors.push("Niepoprawne imię i nazwisko");
        }
        else if (formData.name.trim().length < 3) {
            formErrors.push("Niepoprawne imię i nazwisko");
        }
        else if (name.length < 2) {
            formErrors.push("Niepoprawne imię i nazwisko");

        }
        else if (name[0][0] == name[0][0].toLowerCase() || name[1][0] == name[1][0].toLowerCase()) {
            formErrors.push("Niepoprawne imię i nazwisko");
        }
        if (formData.phoneNo.trim().replaceAll(" ", "").length != 9 && (formData.phoneNo.trim().replaceAll(" ", "").length != 12 && formData.phoneNo[0] != "+")) {
            formErrors.push("Niepoprawny numer telefonu");
        }
        if (formData.ticketType == "") {
            formErrors.push("Nie wybrano biletu");
        }
        setErrors(formErrors);
        if (formErrors.length <= 0 && guests.length < 10) {
            const guest = {
                id: guests[guests.length - 1].id + 1,
                name: formData.name,
                email: formData.email,
                phone: formData.phoneNo,
                ticketType: formData.ticketType
            };
            guestsCopy.push(guest);
            setGuests(guestsCopy);
            //setFormData({name: "",email: "",phoneNo: "",ticketType: ""});
        }
    }
    let form = "";
    if(guests.length < 10){
        form =                             <form>

                                <div className="mb-3">
                                    <label className="form-label" htmlFor='name'>
                                        Imię i nazwisko
                                    </label><br />
                                    <input type="text" id="name" onChange={HandleChange} value={formData.name} /><br />
                                    <label className="form-label" htmlFor='email'>
                                        Adres e-mail
                                    </label><br />
                                    <input
                                        type="text"
                                        className="form-control is-invalid"
                                        onChange={HandleChange}
                                        id="email" value={formData.email} />
                                    <label className="form-label" htmlFor='phoneNo'>
                                        Numer Telefonu
                                    </label><br />
                                    <input type="tel" id="phoneNo" onChange={HandleChange} value={formData.phoneNo} /><br />
                                    <label className='form-label' htmlFor='ticketType'>Typ biletu</label>
                                    <select id='ticketType' onChange={HandleChange} value={formData.ticketType}>
                                        <option>

                                        </option>
                                        <option value="Standard">Standard</option>
                                        <option value="Student">Student</option>
                                        <option value="VIP">VIP</option>
                                        <option value="Premium">Premium</option>
                                        <option value="Speaker">Speaker</option>
                                    </select>
                                    <div className="invalid-feedback">
                                         {errors.map(Error)}
                                    </div>
                                </div>


                                {/* TODO: Registration form */}

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    onClick={HandleSubmit}
                                >
                                    Dodaj uczestnika
                                </button>

                            </form>

    }
    else{
        form = <p>Przepraszamy, wszystkie miejsca zostały już zajęte!</p>
    }
    function HandeFilterChange(event){
        const { value } = event.target;
        setFilter(value);
    }
    let filteredGuests = [...guests];
    if(filter != ""){
         filteredGuests = guests.filter(guest=> guest.name.search(filter));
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
{guests.length} <span className="fs-6 text-secondary">/ 10</span>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm p-3">
                            <div className="text-secondary small">
                                Wolne miejsca
                            </div>
                            <div className="display-6 fw-bold text-success">
                                {10-guests.length}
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
                    <input type="text" id="name" onChange={HandeFilterChange} value={filter}/>
                    <div className="col-lg-4">
                        <section className="card shadow-sm p-4">
                            <h2 className="h5 fw-bold mb-3">
                                Dodaj uczestnika
                            </h2>
                            {form}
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
{guests.length} uczestników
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
                                {filteredGuests.map(Guest)}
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
