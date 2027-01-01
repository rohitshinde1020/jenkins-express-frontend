pipeline {
    agent any

    options {
        skipDefaultCheckout(true)
        disableConcurrentBuilds()
    }

    environment {
        DEPLOY_DIR = '/opt/jenkins-cicd/jenkins-express-frontend'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'node --check server.js'
                sh 'node --check public/script.js'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    COMMIT=$(git rev-parse HEAD)
                    cd "$DEPLOY_DIR"

                    git fetch origin main
                    git checkout --detach "$COMMIT"

                    npm ci
                '''
            }
        }

        stage('Restart Application') {
            steps {
                sh 'sudo -n /usr/bin/systemctl restart jenkins-express.service'
            }
        }

        stage('Health Check') {
            steps {
                sh 'curl --fail --retry 5 --retry-connrefused --retry-delay 2 http://127.0.0.1:3000/api/status'
            }
        }
    }
}