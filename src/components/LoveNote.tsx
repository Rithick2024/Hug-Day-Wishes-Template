import { Heart } from 'lucide-react';

export default function LoveNote() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="relative">
          <div className="absolute -top-6 -left-6 text-rose-200 opacity-50">
            <Heart size={48} fill="currentColor" />
          </div>
          <div className="absolute -bottom-6 -right-6 text-pink-200 opacity-50">
            <Heart size={48} fill="currentColor" />
          </div>

          <div className="bg-gradient-to-br from-peach-50 via-rose-50 to-pink-50 rounded-3xl p-12 shadow-2xl border-4 border-rose-100">
            <div className="text-center mb-6">
              <Heart className="text-rose-400 mx-auto mb-4" size={40} fill="currentColor" />
            </div>

            <p className="text-2xl md:text-3xl font-serif text-rose-700 leading-relaxed text-center italic">
              "In your arms is where I belong,
              <br />
              no matter where we are."
            </p>

            <div className="mt-8 text-center">
              <div className="inline-block border-t-2 border-rose-300 pt-4">
                <p className="text-lg text-rose-600 font-medium">
                  Forever and always ❤️
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
