import React from 'react';
import {
    FaUserTie, FaLightbulb, FaSun, FaTree,
    FaMicrophone, FaFlag, FaPencilAlt
} from 'react-icons/fa';
import './HumanExcellence.css';

// Using actual filenames from src/assets to ensure the page renders correctly
import personalityDevelopmentImg from '../assets/personal_development_class.png';
import summerCampImg from '../assets/summer_camp.png';
import vanamahotsavaImg from '../assets/vana_mahastova.png';
import speechCompetitionImg from '../assets/narendra_speeche.png';
import deshbhaktiClassesImg from '../assets/deshabhakti_class.png';
import skillDevelopmentImg from '../assets/skill_development.png';
import drawingCompetitionsImg from '../assets/drawing_class.png'; // Corrected filename

const HumanExcellence: React.FC = () => {
    return (
        <div className="he-container aura-bg">
            <div className="he-hero">
                <h1>Vivekananda Center for Human Excellence</h1>
                <div className="hero-divider"></div>
                <p className="subtitle">Cultivating Strength, Self-Confidence, and Character in Youth</p>
            </div>

            <div className="he-content">
                <section className="he-section-card">

                    <div className="he-sub-item">
                        <div className="he-image-wrapper">
                            <img src={personalityDevelopmentImg} alt="Personality Development" className="he-img" />
                        </div>
                        <div className="he-text">
                            <div className="he-title-row">
                                <FaUserTie className="he-icon" />
                                <h3>Personality Development Classes</h3>
                            </div>
                            <p>Personality development classes focus on character, confidence, and leadership. Children learn communication skills, discipline, and respect for values. These qualities empower them to become responsible future citizens, contributing to a cultured and well-behaved society.</p>
                        </div>
                    </div>

                    <div className="he-sub-item">
                        <div className="he-image-wrapper">
                            <img src={skillDevelopmentImg} alt="Skill Development" className="he-img" />
                        </div>
                        <div className="he-text">
                            <div className="he-title-row">
                                <FaLightbulb className="he-icon" />
                                <h3>Skill Development</h3>
                            </div>
                            <p>Skill development programs train children in creativity, problem-solving, and practical abilities. These activities build confidence and self-reliance, shaping youth who can face challenges with courage and contribute to the nation’s progress.</p>
                        </div>
                    </div>

                    <div className="he-sub-item">
                        <div className="he-image-wrapper">
                            <img src={summerCampImg} alt="Summer Camp" className="he-img" />
                        </div>
                        <div className="he-text">
                            <div className="he-title-row">
                                <FaSun className="he-icon" />
                                <h3>Summer Camp</h3>
                            </div>
                            <p>Summer camps combine fun with learning through cultural, spiritual, and educational activities. Children gain exposure to values, teamwork, and discipline in a joyful environment, making holidays meaningful and preparing them to live purposeful lives.</p>
                        </div>
                    </div>

                    <div className="he-sub-item">
                        <div className="he-image-wrapper">
                            <img src={vanamahotsavaImg} alt="Vana-mahotsava" className="he-img" />
                        </div>
                        <div className="he-text">
                            <div className="he-title-row">
                                <FaTree className="he-icon" />
                                <h3>Vana-mahotsava</h3>
                            </div>
                            <p>Vana-mahotsava inspires children to love and protect nature. By planting trees and learning about the environment, they develop responsibility towards ecology. This awareness builds environmentally conscious citizens who work for a greener, healthier nation.</p>
                        </div>
                    </div>

                    <div className="he-sub-item">
                        <div className="he-image-wrapper">
                            <img src={speechCompetitionImg} alt="Speech Competition" className="he-img" />
                        </div>
                        <div className="he-text">
                            <div className="he-title-row">
                                <FaMicrophone className="he-icon" />
                                <h3>Speech Competition on Veera Narendra</h3>
                            </div>
                            <p>Speech competitions on Veera Narendra inspire children to emulate young Vivekananda’s courage, clarity, and patriotism. These contests enhance communication skills, confidence, and leadership qualities, nurturing youth who can voice truth with conviction and contribute to nation-building.</p>
                        </div>
                    </div>

                    <div className="he-sub-item">
                        <div className="he-image-wrapper">
                            <img src={deshbhaktiClassesImg} alt="Deshbhakti Classes" className="he-img" />
                        </div>
                        <div className="he-text">
                            <div className="he-title-row">
                                <FaFlag className="he-icon" />
                                <h3>Deshbhakti Classes</h3>
                            </div>
                            <p>Deshbhakti classes kindle love for the motherland through stories of freedom fighters, patriotic songs, and teachings of great leaders. They instill discipline, unity, and sacrifice, preparing children to serve the nation with pride and responsibility.</p>
                        </div>
                    </div>

                    <div className="he-sub-item">
                        <div className="he-image-wrapper">
                            <img src={drawingCompetitionsImg} alt="Drawing Competitions" className="he-img" />
                        </div>
                        <div className="he-text">
                            <div className="he-title-row">
                                <FaPencilAlt className="he-icon" />
                                <h3>Drawing Competitions</h3>
                            </div>
                            <p>Drawing competitions encourage creativity and imagination while connecting children to cultural and patriotic themes. Through colors and art, they express values, devotion, and love for the nation, developing sensitivity and appreciation for beauty in life.</p>
                        </div>
                    </div>

                </section>
            </div>
        </div>
    );
};

export default HumanExcellence;
