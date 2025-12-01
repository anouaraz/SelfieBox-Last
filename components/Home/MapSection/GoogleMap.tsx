"use client"

const GoogleMap = () => {
  return (
    <div className="w-full mx-auto rounded-lg overflow-hidden shadow-lg">
      <iframe
        src="https://maps.google.com/maps?q=Selfiebox+Rabat+Residence+Oum+Kaltoum+Peugeot&t=&z=16&ie=UTF8&iwloc=&output=embed"
        width="100%"
        height="500"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Selfiebox Rabat Location"
      />
    </div>
  )
}

export default GoogleMap

