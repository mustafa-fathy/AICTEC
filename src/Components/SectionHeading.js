let SectionHeading = (props)=> {
    return (
        <div className="section-heading my-5">
            <p className="main-heading-p">{props.title} </p>
            <h2 className="main-heading-h">{props.sectionDescription}</h2>
        </div>
    )
};
export default SectionHeading;