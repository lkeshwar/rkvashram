import React from 'react';
import {
    FaHammer, FaCalculator, FaBrain, FaLightbulb,
    FaLeaf
} from 'react-icons/fa';
import { GiCow } from 'react-icons/gi';
import './RuralDevelopment.css';

// Using actual filenames from src/assets to ensure the page renders correctly
import skillTrainingImg from '../assets/skill_training.png';
import weekendEnglishClassImg from '../assets/weekend_english_class.png';
import vivekaJagruthiClassesImg from '../assets/viveka_jagruthi_classe.png';

const RuralDevelopment: React.FC = () => {
    return (
        <div className="rd-container aura-bg">
            <div className="rd-hero">
                <h1>Rural and Agricultural Development</h1>
                <div className="hero-divider"></div>
                <blockquote className="rd-quote">
                    “All the wealth of the world can’t help one little Indian village if the people are
                    not taught to help themselves. Our work should be mainly educational both moral
                    and intellectual”.
                    <span>- Swami Vivekananda</span>
                </blockquote>
            </div>

            <div className="rd-content">
                <section className="rd-section-card">

                    {/* Cow Shelter - No Image Case */}
                    <div className="rd-sub-item no-image">
                        <div className="rd-text">
                            <div className="rd-title-row">
                                <GiCow className="rd-icon" />
                                <h3>Cow Shelter</h3>
                            </div>
                            <p>
                                The Go Shale promotes cow protection and dairy-based self-reliance among rural families. Awareness on using cow dung and urine in organic farming is encouraged. Children develop compassion and responsibility by serving cows. This initiative safeguards tradition, environment, and spirituality while supporting sustainable rural development.
                            </p>
                        </div>
                    </div>

                    {/* Organic Farming - No Image Case */}
                    <div className="rd-sub-item no-image">
                        <div className="rd-text">
                            <div className="rd-title-row">
                                <FaLeaf className="rd-icon" />
                                <h3>Organic Farming</h3>
                            </div>
                            <p>
                                Organic farming programs guide farmers on chemical-free cultivation. Training includes preparation of natural fertilizers, green manure, and eco-friendly pesticides. The initiative supports healthy food, environmental protection, and farmers’ economic well-being. It also instills environmental awareness and responsibility in children and youth.
                            </p>
                        </div>
                    </div>

                    <div className="rd-sub-item">
                        <div className="rd-image-wrapper">
                            <img src={skillTrainingImg} alt="Skill Training" className="rd-img" />
                        </div>
                        <div className="rd-text">
                            <div className="rd-title-row">
                                <FaHammer className="rd-icon" />
                                <h3>Skill Training</h3>
                            </div>
                            <p>
                                Skill training equips rural youth with skills like tailoring, carpentry, and technical crafts. Skill development creates employment opportunities and promotes self-reliance. It instills hard work, discipline, and creativity, enabling youth to contribute meaningfully to rural progress and community development.
                            </p>
                        </div>
                    </div>

                    {/* Merged Section: Weekend Classes & Exam Support */}
                    <div className="rd-sub-item">
                        <div className="rd-image-wrapper">
                            <img src={weekendEnglishClassImg} alt="Weekend Classes and Exam Support" className="rd-img" />
                        </div>
                        <div className="rd-text">
                            <div className="rd-title-row">
                                <FaCalculator className="rd-icon" />
                                <h3>Educational Support & Exam Guidance</h3>
                            </div>

                            <div className="merged-segment">
                                <h4 className="support-subheading">Weekend English & Mathematics Classes</h4>
                                <p>
                                    Weekend classes in English and Mathematics support rural children’s learning. Experienced teachers strengthen subject knowledge, improve exam performance, and boost confidence. These classes encourage interest in studies, develop clear thinking, and prepare students for future competitive challenges.
                                </p>
                            </div>

                            <div className="merged-segment" style={{ marginTop: '30px' }}>
                                <div className="rd-title-row sub">
                                    <FaBrain className="rd-icon small" />
                                    <h4 className="support-subheading">Exam Fear Removal for 10th Class Students</h4>
                                </div>
                                <p>
                                    Exam fear removal sessions train 10th class students in meditation, motivation, and time management. The program reduces stress, builds confidence, and helps them prepare with balance. It inspires students to face exams calmly and perform to their best potential.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="rd-sub-item">
                        <div className="rd-image-wrapper">
                            <img src={vivekaJagruthiClassesImg} alt="Viveka Jagruti" className="rd-img" />
                        </div>
                        <div className="rd-text">
                            <div className="rd-title-row">
                                <FaLightbulb className="rd-icon" />
                                <h3>Viveka Jagruti Classes in Rural Schools</h3>
                            </div>
                            <p>
                                Viveka Jagruti classes inspire rural school children with stories of Swami Vivekananda’s life and ideals. They promote discipline, patriotism, and service spirit. These sessions nurture leadership, responsibility, and values, shaping children into future citizens committed to building a strong and cultured society.
                            </p>
                        </div>
                    </div>

                </section>
            </div>
        </div>
    );
};

export default RuralDevelopment;
