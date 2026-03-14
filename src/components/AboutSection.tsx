import { PixelImage } from '@/components/ui/pixel-image';
import { TextEffect } from '@/components/ui/text-effect';
import { TypingAnimation } from '@/components/ui/typing-animation';
import { Highlighter } from '@/components/ui/highlighter';

export default function AboutSection() {
    return (
        <section id="about">
            <h2 className="section-title">
                <TypingAnimation>About Me</TypingAnimation>
            </h2>

            <div className="about-container">
                <div className="img_cont" style={{ overflow: 'visible', boxShadow: 'none', background: 'transparent' }}>
                    <PixelImage
                        src="/aboutbw.jpeg"
                        customGrid={{ rows: 4, cols: 6 }}
                        grayscaleAnimation
                    />
                </div>
                <div className="about_txt">
                    <h1 className="txt_1">
                        <TextEffect per="char" preset="fade">
                            I am Adish, An aspiring Full Stack developer doing his undergrad currently from Chennai, Tamilnadu.
                        </TextEffect>
                    </h1>
                    <p className="txt_2">
                        I am Adish Ram, an aspiring <Highlighter color="#87CEFA">Full Stack Developer and AI/ML Engineer</Highlighter> currently pursuing my undergraduate degree in Computer Science and Engineering at VIT Chennai, with a specialization in AI &amp; ML. I am passionate about building innovative and user-friendly applications that leverage the power of technology to solve real-world problems.
                    </p>
                    <p className="txt_2">
                        As a Full Stack Developer, I have a strong foundation in <Highlighter color="#FF9800" action="underline">front-end and back-end technologies</Highlighter>, allowing me to design and develop comprehensive web applications. I am proficient in various programming languages and frameworks, and I am always eager to learn and adapt to the ever-evolving tech landscape.
                    </p>
                    <p className="txt_2">
                        In addition to my academic pursuits, I serve as a Teaching Professional at VITeach, where I share my knowledge and experience with fellow underprivileged students. Furthermore, I contribute to iSpace VITC as an iOS Developer, working on exciting projects that enhance the digital experience. I am always seeking new challenges and opportunities to learn and grow, and I am eager to connect with other tech enthusiasts.
                    </p>
                </div>
            </div>
        </section>
    );
}
