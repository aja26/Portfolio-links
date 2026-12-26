import Footer from '../components/Footer';

export default function About(){
    return <>
        <div className="main-container about-container">
            <section>
                <h1>Crafting digital experiences from concept to code.</h1>

                <p>I am currently a freelance digital designer with over ten years of experience, I specialise in delivering creative and technical solutions for small to medium-sized businesses. My focus lies in crafting impactful digital and print designs, developing custom HTML/CSS websites, and implementing targeted UX/UI improvements to enhance user engagement and optimise search rankings.</p>

                <p>With a proven ability to tackle diverse design challenges, I aim to empower businesses to achieve their unique goals through tailored solutions. My expertise in experience design, landing pages, and multitasking allows me to create meaningful, user-centered designs that align with client objectives and drive results.</p>

                {/* <!-- turn on when going live use  --> */}
                <a target="_blank" href="#">Download CV</a>
                {/* <!-- <a target="_blank" href="/media/docs/Adam_Alexander_CV-UXUI-Designer.pdf">Download CV</a> --> */}

                <img src="" alt="" />
            </section>
            <section className="my-process">
                <h2>My Process</h2>
                <p>Here's how I approach each project:</p>
                <ul>
                    {/* design like cards with some graphics perhaps */}
                    <li> 
                        <div className="card" id="card1">
                            <h3>Research and Analysis</h3>
                        </div>
                    </li>
                    <li>
                        <div className="card" id="card2">
                            <h3>Concept Development</h3>
                        </div>
                    </li>
                    <li>
                        <div className="card" id="card3">
                            <h3>Design Implementation</h3>
                        </div>
                    </li>
                </ul>
            </section>
        </div>

        {/* Overview of process section */}

        <Footer />
        </>
}