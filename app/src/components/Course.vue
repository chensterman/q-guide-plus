<template>
    <v-card class="pa-5 ma-10" color="#f8e8ca">
        <v-row>
            <v-col cols=4>
                <v-btn class="mb-2" :href="summary.url" target="_blank">
                    <div class="catalog">{{ summary.catalog }}</div>
                    <v-icon color="#B71C1C">mdi-open-in-new</v-icon> 
                </v-btn>
                <div class="title">{{ summary.title }}</div>
                <v-divider class="ma-2"/>
                <div>Instructor - {{ summary.instructor }}</div>
                <v-divider class="ma-2"/>
                <div>Department - {{ summary.department }}</div>
                <v-divider class="ma-2"/>
                <div>Term - {{ summary.term }}</div>
            </v-col>

            <v-col>
                <div class="cardtitle">Course Ratings</div>
                <div class="d-flex flex-row justify-space-around">
                    <div class="center" v-for="(value, key) in ratings" v-bind:key="key">
                        <div :style="colorMap(value, 2, 5)">{{ displayValue(value) }}</div>
                        <div class="key">{{ key.charAt(0).toUpperCase() + key.slice(1) }}</div>
                    </div>
                </div>
                <v-divider class="ma-2"/>
                <div class="cardtitle">Instructor Ratings</div>
                <div class="d-flex flex-row justify-space-around">
                    <div class="center" v-for="(value, key) in instructorRatings" v-bind:key="key">
                        <div :style="colorMap(value, 2, 5)">{{ displayValue(value) }}</div>
                        <div class="key">{{ key.charAt(0).toUpperCase() + key.slice(1) }}</div>
                    </div>
                </div>
                <v-divider class="ma-2"/>
                <div class="cardtitle">Evaluations</div>
                <div class="d-flex flex-row justify-space-around">
                    <div class="center">
                        <div>{{ displayValue(stat.enrollment) }}</div>
                        <div class="key">Enrollment</div>
                    </div>
                    <div class="center">
                        <div>{{ displayValue(stat.responses) }}</div>
                        <div class="key">Responses</div>
                    </div>
                    <div class="center">
                        <div>{{ displayValue(evaluation.workload) }}</div>
                        <div class="key">Workload</div>
                    </div>
                    <div class="center">
                        <div :style="colorMap(evaluation.recommend, 2, 5)">{{ displayValue(evaluation.recommend) }}</div>
                        <div class="key">Recommendability</div>
                    </div>
                    <div class="center">
                        <div :style="colorMap(evaluation.sentiment, 0, 1)">
                            {{ sentimentLabel }}
                        </div>
                        <div class="key">Sentiment</div>
                    </div>
                </div>
            </v-col>
        </v-row>
    </v-card>
</template>

<script>
  export default {
    name: 'Course',
    props: {
        course: {
            type: Object,
            required: true,
        },
    },
    computed: {
        summary() {
            return this.course.courseSummary || {};
        },
        ratings() {
            return this.course.courseRating || {};
        },
        instructorRatings() {
            return this.course.instructorRating || {};
        },
        stat() {
            return this.course.courseStat || {};
        },
        evaluation() {
            return this.course.courseEval || {};
        },
        sentimentLabel() {
            const value = this.evaluation.sentiment;
            if (value === undefined || value === null || value === "") {
                return "";
            }
            return (Math.round(value * 100) / 100) + " " + this.emojiMap(value, 0, 1);
        },
    },
    methods: {
        displayValue(value) {
            if (value === undefined || value === null || value === "") {
                return "";
            }
            return value;
        },
        colorMap(value, min, max) {
            if (value === undefined || value === null || value === "") {
                return "";
            }

            var textShadow = "";
            if (value < min) {
                return "color:rgb(200, 0, 0);" + textShadow;
            }

            var mid = (min + max) / 2;
            var mdiff = (max - min) / 2;
            var vdiff = value - min;
            if (value < mid) {
                var color = Math.round(200 * (vdiff / mdiff));
                return "color:rgb(200, " + String(color) + ", 0);" + textShadow;
            } else {
                var color = Math.round(255 * (1 - (vdiff - mdiff) / mdiff));
                return "color:rgb(" + String(color) + ", 200, 0);" + textShadow;
            }
        },
        emojiMap(value, min, max){
            if (value === undefined || value === null || value === "") {
                return "";
            }
            if (value < min) {
                return "😠";
            }
            var mid = (min + max) / 2;
            if (value < mid) {
                return "😐";
            } else {
                return "😀";
            }
        },
    },
  }
</script>

<style scoped>
div.catalog {
    text-align: center;
    font-size: 1.5vw;
    color: #B71C1C;
}

div.title {
    font-size: 1vw;
}

div.cardtitle {
    text-align: center;
    font-size: 1vw;
    margin-bottom: 5px;
}

div.center {
    text-align: center;
}

div.key {
    text-align: center;
    font-size: 0.8vw;
}
</style>
