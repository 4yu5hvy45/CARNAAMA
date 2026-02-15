import React from 'react';
import { ServiceItem } from '../types';

const Services: React.FC = () => {
    const services: ServiceItem[] = [
        {
            title: "Paint Protection Film",
            description: "Self-healing invisible shield against stone chips and scratches.",
            tag: "Extreme Durability",
            tagClass: "text-primary",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB8k2wj0JDYJxMpsrmguXYGxTTnCvC1YeORLRpG4gDUbcjWZeqyGbuOPiXQI9-MIqDgf-8rgwqDMIcboPjnE3nZm10CQuQobIIJ9T3C_owqGIrXev5sVi4wArVs6J7idZEPgWPlSnW7xA7uwtCONnk6pYoJN2polNPy5rrdWN9z-fO85yWDLXCk3BbKb3-Ul44aa2y60nRQoIMPgKQ12LDAeyBLZ3QmRfmn8XFH377n11Fe5zeReYGBfrI8iZbTp7G0IFICtLg-7Ko"
        },
        {
            title: "Ceramic Coating",
            description: "9H hardness & hydrophobic properties for ultimate chemical resistance.",
            tag: "Deep Mirror Gloss",
            tagClass: "text-primary",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDSkxUQimnW6HCEt73Rnmq0FLTC149sm1ZEInAdQsZLnkg0hYkiSs3SB-8nWMkwgS3YCEXdLxQunNd1XTFKAJcDdCBWUlR_Y2LXWh4P0vFx4g8sQoOLigtvovnjDB4tkUnYY98UT8rOiiRMLrVPz9cXfJS639ZQqZH4vcf1MP4qJgtwWKNwpuqctNeyv-6gIjQIhN75Rlbv84d6Lf15srNNopcZu-3mU8C5VBj3MDvN_CEDKYjiB91AYD25rDVcNuKMG_aNw4VCMxg"
        },
        {
            title: "Graphene Coating",
            description: "Advanced thermal resistance and reduced water spotting.",
            tag: "Next-Gen Tech",
            tagClass: "text-white bg-primary/20 border border-primary/50 py-1 rounded px-2",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtOsQHpL8ihNbDgh3Iy-XsBCsRZlSPjuC8-NT9yqByVvxUyS3K-QIsFN1XRZips671KBRnBhAvp8ASzRxxIjq2qjqKHqZBmJRdjboUJHaiIra2x9-E9Cyuf7jNnNC5WqNp_uqwFJQAEQp4EdSEX9qi4PY6CRyB7pooj2V3uTEnHKTl-btCktbxNpfWKwdv7A647-vNL4IqIHCDanZfi7YPKptjCrJHGvpOVmqMsqnVouLzL3bKYZc60C6FZmbGLSYs-PQNlSeSygI"
        },
        {
            title: "Full Restoration",
            description: "Deep steam cleaning and interior leather rejuvenation.",
            tag: "Showroom New",
            tagClass: "text-primary",
            image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAN4uUM7hmLWbvlbgFuRMqn2lazgtVjpCp1_8CYcPW_RWZJrnkbR_INdqQO8JgGUcAkrI64vNreWjKZcni4L7kEDQnEBxlIq0QfiqBZyGnwUaQMAJqexW4A4I2ci6JXTp6QrIq2sxHZ04s-TkPGQTEp8wvkMGJ2yd38ivn2KQGpOAIFyZkoVFccICOJaddMYN653RfkbLl5RHA7LS0xmo74RibsfcS2hHTPeFXWrUFs4oW57zeLRc3rmQSmCuZzbmlu_Lk3LqdByxw"
        }
    ];

    return (
        <section id="services" className="py-24 px-6 lg:px-40">
            <div className="mb-16">
                <h2 className="text-3xl lg:text-5xl font-black tracking-tight mb-4 uppercase text-white">Professional Services</h2>
                <div className="h-1.5 w-24 bg-primary"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {services.map((service, index) => (
                    <div 
                        key={index} 
                        className={`group relative overflow-hidden rounded-xl bg-surface-dark aspect-[3/4] ${index === 2 ? 'ring-2 ring-primary mat-shadow' : ''}`}
                    >
                        <div 
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                            style={{ backgroundImage: `url('${service.image}')` }}
                        />
                        {/* Overlay */}
                        {index === 2 && <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent mix-blend-multiply" />}
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent" />
                        
                        {index === 2 && (
                            <div className="absolute top-4 right-4 bg-primary text-white text-[10px] font-black px-2 py-1 rounded uppercase">
                                Premium Choice
                            </div>
                        )}

                        <div className="absolute bottom-0 p-6 flex flex-col gap-2">
                            <h4 className="text-xl font-bold text-white">{service.title}</h4>
                            <p className={`text-xs text-slate-300 transition-opacity duration-300 ${index === 2 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                                {service.description}
                            </p>
                            <span className={`${service.tagClass} text-[10px] font-black uppercase tracking-widest mt-2 w-fit`}>
                                {service.tag}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;