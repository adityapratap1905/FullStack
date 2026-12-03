function Test() {
    let title1 = "Title";
    let title2 = "Title2";
    let para = "Paragraph";

    let img = "https://picsum.photos/200";
    let imgalt = "Picsum image";

    return (
        <>
            <h1 style={{backgroundColor:"red",color:"white"}}>{title1}</h1>
            <h2>{title2}</h2>
            <p>{para}</p>
            <img src={img} alt={imgalt} />
        </>
    );
}

export default Test;