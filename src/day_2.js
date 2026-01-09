function Day2() {

    const name = "Sandali Khobragade";
    const age = 23;
    const edu = "MCA Science";
    const company = "Zeta-V Technology Solutions";

    return (
        <div className = "content">
        <h2>Displaying Dynamic Data</h2>
        <p>My name is {name}.</p>
        <p>My age is {age}.</p>
        <p>I completed my graduation in {edu}.</p>
        <p>I work at {company}.</p>
        </div>
    );

}

export default Day2;