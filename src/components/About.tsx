
const About = () => {
  return (
    <div className="animate-fadeIn">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto rounded"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Hello! I'm Rahul</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                 I’m a Full Stack Developer passionate about building modern web applications with the MERN stack.
                 I love solving problems, creating smooth user experiences, and learning new technologies that help me
                  grow as a developer.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                My journey in tech started with a curiosity about how things work, and it has 
                evolved into a career where I get to build amazing products that users love.
              </p>
              <p className="text-blue-600 font-medium">
                When I'm not coding, you can find me exploring new technologies, exploring nature, 
                or enjoying a good cup of coffee.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">5+</div>
                <div className="text-gray-700 text-sm">Projects Completed</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">100+</div>
                <div className="text-gray-700 text-sm">Leetcode</div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">What I Do</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-medium text-gray-900">Frontend Development</h4>
                  <p className="text-gray-600 text-sm">Creating responsive and interactive user interfaces</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-medium text-gray-900">Backend Development</h4>
                  <p className="text-gray-600 text-sm">Building robust server-side applications and APIs</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-medium text-gray-900">Full Stack Solutions</h4>
                  <p className="text-gray-600 text-sm">End-to-end development from concept to deployment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;