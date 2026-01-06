// Complete curriculum data for all courses
const curriculum = {
    'reading-music': {
        title: 'Reading Music',
        description: 'Learn to read standard music notation',
        color: 'purple',
        duration: '2-3 hours',
        lessons: [
            { 
                id: 1, 
                title: 'Introduction to Music Notation', 
                duration: '8 min',
                content: `
                    <h2 class="text-3xl font-bold mb-6">Introduction to Music Notation</h2>
                    <p class="mb-4">Welcome to music notation! In this lesson, you'll learn the basics of how music is written down and communicated.</p>
                    <p class="mb-4">Music notation is a system of symbols that represents musical sounds. It allows composers to preserve their works and musicians to perform them accurately.</p>
                    <h3 class="text-2xl font-bold mt-8 mb-4">Key Concepts:</h3>
                    <ul class="list-disc pl-6 space-y-2 mb-6">
                        <li>The staff: Five parallel horizontal lines</li>
                        <li>Notes: Symbols representing pitch and duration</li>
                        <li>Clefs: Symbols that define the pitch range</li>
                        <li>Time signatures: Symbols that define rhythm</li>
                    </ul>
                    <p class="mt-6">By the end of this course, you'll be able to read music notation fluently and understand the fundamentals of written music.</p>
                `
            },
            { id: 2, title: 'The Staff and Clefs', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">The Staff and Clefs</h2><p class="mb-4">The staff (or stave) is the foundation of music notation. It consists of five horizontal lines and four spaces between them.</p><p class="mb-4">Each line and space represents a different pitch. Notes are placed on the staff to indicate which pitch to play.</p><h3 class="text-2xl font-bold mt-8 mb-4">The Two Main Clefs:</h3><ul class="list-disc pl-6 space-y-2"><li><strong>Treble Clef (G Clef):</strong> Used for higher-pitched instruments and voices</li><li><strong>Bass Clef (F Clef):</strong> Used for lower-pitched instruments and voices</li></ul>` },
            { id: 3, title: 'Note Names on the Treble Clef', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Note Names on the Treble Clef</h2><p class="mb-4">In treble clef, the lines from bottom to top are E, G, B, D, F (Every Good Boy Does Fine).</p><p class="mb-4">The spaces from bottom to top spell F, A, C, E (FACE).</p>` },
            { id: 4, title: 'Note Names on the Bass Clef', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Note Names on the Bass Clef</h2><p class="mb-4">In bass clef, the lines are G, B, D, F, A (Good Boys Do Fine Always).</p><p class="mb-4">The spaces are A, C, E, G (All Cows Eat Grass).</p>` },
            { id: 5, title: 'Ledger Lines', duration: '8 min', content: `<h2 class="text-3xl font-bold mb-6">Ledger Lines</h2><p class="mb-4">Ledger lines extend the staff for notes that fall above or below the five main lines.</p>` },
            { id: 6, title: 'Note Values and Duration', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Note Values and Duration</h2><p class="mb-4">Different note shapes indicate different durations. Learn about whole notes, half notes, quarter notes, and more.</p>` },
            { id: 7, title: 'Rests and Silence', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">Rests and Silence</h2><p class="mb-4">Rests are symbols indicating periods of silence in music.</p>` },
            { id: 8, title: 'Dots and Ties', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Dots and Ties</h2><p class="mb-4">Dots and ties extend note durations in specific ways.</p>` },
            { id: 9, title: 'Time Signatures', duration: '14 min', content: `<h2 class="text-3xl font-bold mb-6">Time Signatures</h2><p class="mb-4">Time signatures tell you how many beats are in each measure.</p>` },
            { id: 10, title: 'Simple vs Compound Meter', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">Simple vs Compound Meter</h2><p class="mb-4">Learn the difference between simple and compound time signatures.</p>` },
            { id: 11, title: 'Reading Rhythms', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Reading Rhythms</h2><p class="mb-4">Practice reading and counting rhythms accurately.</p>` },
            { id: 12, title: 'Practice: Sight Reading', duration: '20 min', content: `<h2 class="text-3xl font-bold mb-6">Practice: Sight Reading</h2><p class="mb-4">Apply everything you've learned to sight-read simple melodies.</p>` }
        ]
    },
    'scales-keys': {
        title: 'Scales & Keys',
        description: 'Master major and minor scales, modes, and key signatures',
        color: 'blue',
        duration: '3-4 hours',
        lessons: [
            { id: 1, title: 'What is a Scale?', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">What is a Scale?</h2><p class="mb-4">A scale is a collection of musical notes ordered by pitch.</p>` },
            { id: 2, title: 'The Major Scale Pattern', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">The Major Scale Pattern</h2><p class="mb-4">The major scale follows the pattern: W-W-H-W-W-W-H</p>` },
            { id: 3, title: 'Building Major Scales', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Building Major Scales</h2><p class="mb-4">Learn to construct major scales starting from any note.</p>` },
            { id: 4, title: 'The Circle of Fifths', duration: '18 min', content: `<h2 class="text-3xl font-bold mb-6">The Circle of Fifths</h2><p class="mb-4">The circle of fifths shows the relationship between all 12 keys.</p>` },
            { id: 5, title: 'Key Signatures', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Key Signatures</h2><p class="mb-4">Key signatures indicate which notes are sharp or flat throughout a piece.</p>` },
            { id: 6, title: 'The Natural Minor Scale', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">The Natural Minor Scale</h2><p class="mb-4">The natural minor scale has a different pattern than major.</p>` },
            { id: 7, title: 'Harmonic Minor Scale', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Harmonic Minor Scale</h2><p class="mb-4">The harmonic minor scale raises the 7th degree.</p>` },
            { id: 8, title: 'Melodic Minor Scale', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Melodic Minor Scale</h2><p class="mb-4">The melodic minor scale is different ascending and descending.</p>` },
            { id: 9, title: 'Relative Major and Minor', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">Relative Major and Minor</h2><p class="mb-4">Every major key has a relative minor that shares the same key signature.</p>` },
            { id: 10, title: 'Introduction to Modes', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Introduction to Modes</h2><p class="mb-4">Modes are scales derived from the major scale.</p>` },
            { id: 11, title: 'The Seven Modes', duration: '20 min', content: `<h2 class="text-3xl font-bold mb-6">The Seven Modes</h2><p class="mb-4">Learn Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, and Locrian modes.</p>` },
            { id: 12, title: 'Pentatonic Scales', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Pentatonic Scales</h2><p class="mb-4">The pentatonic scale is a 5-note scale used extensively in many musical styles.</p>` },
            { id: 13, title: 'Blues Scale', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">Blues Scale</h2><p class="mb-4">The blues scale adds a distinctive blues flavor.</p>` },
            { id: 14, title: 'Chromatic Scale', duration: '8 min', content: `<h2 class="text-3xl font-bold mb-6">Chromatic Scale</h2><p class="mb-4">The chromatic scale contains all 12 pitches.</p>` },
            { id: 15, title: 'Practice: Scale Recognition', duration: '20 min', content: `<h2 class="text-3xl font-bold mb-6">Practice: Scale Recognition</h2><p class="mb-4">Test your ability to identify scales by ear and sight.</p>` }
        ]
    },
    'intervals': {
        title: 'Intervals',
        description: 'Identify and construct all interval types',
        color: 'green',
        duration: '2 hours',
        lessons: [
            { id: 1, title: 'What is an Interval?', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">What is an Interval?</h2><p class="mb-4">An interval is the distance between two pitches.</p>` },
            { id: 2, title: 'Measuring Intervals', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Measuring Intervals</h2><p class="mb-4">Intervals are measured by counting letter names and half steps.</p>` },
            { id: 3, title: 'Perfect Intervals', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Perfect Intervals</h2><p class="mb-4">Unisons, 4ths, 5ths, and octaves can be perfect.</p>` },
            { id: 4, title: 'Major and Minor Intervals', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Major and Minor Intervals</h2><p class="mb-4">2nds, 3rds, 6ths, and 7ths can be major or minor.</p>` },
            { id: 5, title: 'Augmented and Diminished', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Augmented and Diminished Intervals</h2><p class="mb-4">Intervals can be raised or lowered to become augmented or diminished.</p>` },
            { id: 6, title: 'Interval Inversion', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">Interval Inversion</h2><p class="mb-4">When you flip an interval, its quality and size change in predictable ways.</p>` },
            { id: 7, title: 'Compound Intervals', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Compound Intervals</h2><p class="mb-4">Compound intervals span more than an octave.</p>` },
            { id: 8, title: 'Consonance vs Dissonance', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">Consonance vs Dissonance</h2><p class="mb-4">Some intervals sound stable (consonant) while others create tension (dissonant).</p>` },
            { id: 9, title: 'Ear Training: Intervals', duration: '20 min', content: `<h2 class="text-3xl font-bold mb-6">Ear Training: Intervals</h2><p class="mb-4">Practice identifying intervals by ear using songs and exercises.</p>` },
            { id: 10, title: 'Practice: Interval Recognition', duration: '20 min', content: `<h2 class="text-3xl font-bold mb-6">Practice: Interval Recognition</h2><p class="mb-4">Test your interval recognition skills with comprehensive exercises.</p>` }
        ]
    },
    'chords': {
        title: 'Chords',
        description: 'Build and analyze triads, seventh chords, and progressions',
        color: 'yellow',
        duration: '4-5 hours',
        lessons: [
            { id: 1, title: 'What is a Chord?', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">What is a Chord?</h2><p class="mb-4">A chord is three or more notes played simultaneously.</p>` },
            { id: 2, title: 'Building Triads', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Building Triads</h2><p class="mb-4">Triads are built by stacking thirds.</p>` },
            { id: 3, title: 'Major Triads', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Major Triads</h2><p class="mb-4">Major triads have a major third and perfect fifth.</p>` },
            { id: 4, title: 'Minor Triads', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Minor Triads</h2><p class="mb-4">Minor triads have a minor third and perfect fifth.</p>` },
            { id: 5, title: 'Diminished Triads', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Diminished Triads</h2><p class="mb-4">Diminished triads have a minor third and diminished fifth.</p>` },
            { id: 6, title: 'Augmented Triads', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Augmented Triads</h2><p class="mb-4">Augmented triads have a major third and augmented fifth.</p>` },
            { id: 7, title: 'Chord Inversions', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Chord Inversions</h2><p class="mb-4">Chords can be inverted by changing which note is in the bass.</p>` },
            { id: 8, title: 'Seventh Chords Introduction', duration: '15 min', content: `<h2 class="text-3xl font-bold mb-6">Seventh Chords</h2><p class="mb-4">Seventh chords add another third on top of a triad.</p>` }
        ]
    },
    'harmony': {
        title: 'Harmony',
        description: 'Study voice leading, functional harmony, and analysis',
        color: 'pink',
        duration: '5-6 hours',
        lessons: [
            { id: 1, title: 'Introduction to Harmony', duration: '12 min', content: `<h2 class="text-3xl font-bold mb-6">Introduction to Harmony</h2><p class="mb-4">Harmony is the vertical aspect of music - how notes combine simultaneously.</p>` }
        ]
    },
    'ear-training': {
        title: 'Ear Training',
        description: 'Develop interval, chord, and melody recognition',
        color: 'indigo',
        duration: '6-8 hours',
        lessons: [
            { id: 1, title: 'Introduction to Ear Training', duration: '10 min', content: `<h2 class="text-3xl font-bold mb-6">Introduction to Ear Training</h2><p class="mb-4">Ear training develops your ability to identify musical elements by ear.</p>` }
        ]
    }
};

// Get user progress from storage (placeholder - would use real backend)
function getUserProgress() {
    const stored = localStorage.getItem('opusProgress');
    return stored ? JSON.parse(stored) : {};
}

function saveUserProgress(courseId, lessonId, completed) {
    const progress = getUserProgress();
    if (!progress[courseId]) {
        progress[courseId] = {};
    }
    progress[courseId][lessonId] = completed;
    localStorage.setItem('opusProgress', JSON.stringify(progress));
}

function isLessonCompleted(courseId, lessonId) {
    const progress = getUserProgress();
    return progress[courseId] && progress[courseId][lessonId];
}