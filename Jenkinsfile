
pipeline {
    agent any

    stages {

        stage('Checkout') {
            steps {
                echo 'Getting code from GitHub'
                checkout scm
            }
        }

        stage('Build') {
            steps {
                dir('backend') {
                    bat 'npm install'
                }
                echo 'Build completed successfully'
            }
        }

        stage('Test') {
            steps {
                dir('backend') {
                    bat 'npm test'
                }
                echo 'Testing completed successfully'
            }
        }

        stage('Deploy') {
            steps {
                bat '''
                if not exist C:\\deploy\\CICD-Project mkdir C:\\deploy\\CICD-Project
                xcopy backend C:\\deploy\\CICD-Project\\backend /E /I /Y
                '''
                echo 'Deployment completed successfully'
            }
        }
    }

    post {
        success {
            echo 'CI/CD Pipeline Successful!'
        }
        failure {
            echo 'CI/CD Pipeline Failed!'
        }
    }
}
