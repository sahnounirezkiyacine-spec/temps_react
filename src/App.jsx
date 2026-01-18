import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    // 🔹 STATE
    this.state = {
      Personne: {
        fullName: "Yacine",
        bio: "Développeur web passionné par React",
        imgSrc: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
        profession: "Développeur Web chez gomycode"
      },
      show: false,
      elapsedTime: 0
    };
  }

  componentDidMount() {
    // ⏱️ Timer
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        elapsedTime: prevState.elapsedTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // 🧹 Nettoyage
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      show: !prevState.show
    }));
  };

  render() {
    const { Personne, show, elapsedTime } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>React Vite - Class Component</h1>

        <button
          onClick={this.toggleShow}
          style={{
            padding: "10px 20px",
            margin: "20px",
            cursor: "pointer"
          }}
        >
          {show ? "Cacher le profil" : "Afficher le profil"}
        </button>

        <p>⏱️ Temps écoulé : {elapsedTime} secondes</p>

        {show && (
          <div
            style={{
              width: "300px",
              margin: "20px auto",
              padding: "20px",
              borderRadius: "10px",
              border: "1px solid #ccc"
            }}
          >
            <img
              src={Personne.imgSrc}
              alt="profil"
              style={{ width: "120px", borderRadius: "50%" }}
            />
            <h2>{Personne.fullName}</h2>
            <p>{Personne.bio}</p>
            <p><strong>{Personne.profession}</strong></p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
