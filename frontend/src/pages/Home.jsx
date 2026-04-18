import Hero from '../components/Hero'

const Home = () => {
  return (
    <div>
      <Hero />
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[{step:'01', title:'Browse APIs', description:'Explore our curated directory of 100+ public APIs across various categories', icon:'🔍'}, {step:'02', title:'Test in Browser', description:'Try APIs directly without writing code. See real responses instantly', icon:'⚡'}, {step:'03', title:'Copy Code', description:'Get ready-to-use code snippets in your preferred language', icon:'📝'}].map((item)=> (
              <div key={item.step} className="glass rounded-xl p-8 text-center card-hover">
                <div className="text-6xl mb-4">{item.icon}</div>
                <div className="text-primary-400 font-bold mb-2">STEP {item.step}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
