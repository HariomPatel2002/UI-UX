import dashboardPhoto from '../assets/dashboardPhoto.png'
import googleLogo from '../assets/google.png'
import clutchLogo from '../assets/Clutch.png'
import goodFirmsLogo from '../assets/goodFirms.png'
import './comman.css';
function Home(){
    return(
        <>
        <div className="main_div">
            <div className="first_div">
                <div className='left_box'>
                    <img src={dashboardPhoto} alt="" />
                </div>
                <div className='right_box'>
                    <div className='r0'>
                        <span>Business Growth, Powered by AI</span>
                    </div>
                    <div className='r1'>
                        <span>AI-Driven Software Development 
                                & Digital Innovation</span>
                    </div>
                    <div className='r2'>
                        <span>
                            Get ready to work with the best team delivering innovative and advanced 
                            technology solutions powered by AI. We drive business growth by reshaping 
                            digital experiences that tackle challenges with innovation and agility.
                        </span>
                    </div>
                    <div className='testimonials_container'>
                        <div className='testimonial_card'>
                            <img src={googleLogo} alt="Google" className='testimonial_image'/>
                        </div>
                        <div className='testimonial_card'>
                            <img src={clutchLogo} alt="Clutch" className='testimonial_image'/>
                        </div>
                        <div className='testimonial_card'>
                            <img src={goodFirmsLogo} alt="GoodFirms" className='testimonial_image'/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}
export default Home;
