
import ServiceItem from './seviceItem'

function Service() {
    let services = [
        {
            id: 1,
            serviceIcon: '(1)bi bi-briefcase',
            serviceTitle: 'web Design',
            serviceInfo: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.',
        },
        {
            id: 2,
            serviceIcon: 'bi bi-card-checklist',
            serviceTitle: 'Software Engeneering',
            serviceInfo: '(2)Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.',
        },
        {
            id: 3,
            serviceIcon: 'bi bi-bar-chart',
            serviceTitle: 'Managment',
            serviceInfo: '(3)Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.',
        },
        {
            id: 4,
            serviceIcon: 'bi bi-bar-chart',
            serviceTitle: 'C++',
            serviceInfo: '(4)Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.',
        },
        {
            id: 5,
            serviceIcon: 'bi bi-bar-chart',
            serviceTitle: 'Java Learning',
            serviceInfo: '(5)Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.',
        },
        {
            id: 6,
            serviceIcon: 'bi bi-bar-chart',
            serviceTitle: 'Artificial Intilligence',
            serviceInfo: '(6)Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni adipisci eaque autem fugiat! Quia, provident vitae! Magni tempora perferendis eum non provident.',
        },
    ]
    return (
        <section id="services">
            <div className="container">
                <div className="section-info">
                    <h2 className="section-title">SERVICES</h2>
                    <p className="section-desc">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>
                <div className="row">
                    {services.map(s => (
                        <ServiceItem key={services.id} {...s} />)
                    )}

                </div>
            </div>
        </section>
    )
} export default Service