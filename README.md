# AWS ECS Fargate CI/CD Pipeline

This project demonstrates a complete CI/CD pipeline for deploying a Node.js web application to Amazon ECS using AWS Fargate. The application displays the latest AWS "What's New" announcements fetched from a static JSON data source.

## Architecture Overview

The pipeline consists of the following components:

1. **Application**: A Node.js Express web server that serves static news content
2. **Containerization**: Docker container built from the application code
3. **CI/CD Pipeline**: 
   - AWS CodeBuild for building and pushing Docker images
   - AWS CodeDeploy for blue/green deployments to ECS
4. **Infrastructure**: ECS Fargate service with Application Load Balancer

### Architecture Diagram
![Architecture](Images/Architecture.png)

### Deployment Flow
![Deployment](Images/Deployment.png)

### Pipeline Flow
![Pipeline](Images/Pipeline.png)

## Project Structure

```
├── Dockerfile                 # Docker configuration for the Node.js application
├── App/                       # Application source code
│   ├── index.js              # Main Express server
│   ├── package.json          # Node.js dependencies
│   ├── static-news-data.json # Static AWS news data
│   ├── routes/
│   │   └── news.js           # API endpoint for news data
│   └── static/               # Frontend assets
│       ├── index.html        # Main HTML page
│       ├── css/
│       │   └── app.css       # Stylesheet
│       ├── js/
│       │   └── news.js       # Frontend JavaScript
│       └── img/              # Images and favicon
├── Deployment/               # Deployment configuration
│   ├── appspec.yaml          # CodeDeploy application specification
│   └── taskdef.json          # ECS task definition
├── Scripts/
│   └── buildspec.yaml        # CodeBuild build specification
└── Images/                   # Architecture diagrams
    ├── Architecture.png
    ├── Deployment.png
    └── Pipeline.png
```

## Application Details

### Backend (Node.js/Express)
- **Port**: 80
- **API Endpoint**: `/api/news` - Returns the first 4 AWS news items
- **Static Files**: Served from `/static` directory
- **Data Source**: Static JSON file containing AWS "What's New" announcements

### Frontend
- Simple HTML/CSS/JavaScript application
- Fetches news data via AJAX and displays it
- Responsive design with AWS branding

## CI/CD Pipeline

### CodeBuild (buildspec.yaml)
1. Authenticates with Amazon ECR
2. Builds Docker image from source code
3. Tags image with commit hash
4. Pushes image to ECR
5. Generates deployment artifacts:
   - `imagedefinitions.json` - For CodeDeploy
   - `imageDetail.json` - Image metadata

### CodeDeploy (appspec.yaml)
- Performs blue/green deployment to ECS service
- Updates task definition with new container image
- Routes traffic through Application Load Balancer

### ECS Configuration (taskdef.json)
- **CPU**: 256 units (0.25 vCPU)
- **Memory**: 512 MB
- **Network Mode**: awsvpc
- **Compatibility**: FARGATE
- **Logging**: CloudWatch Logs (`cicd-logs` log group)

## Prerequisites

Before deploying this pipeline, ensure you have:

1. **AWS Account** with appropriate permissions
2. **ECS Cluster** and **Service** configured
3. **Application Load Balancer** set up
4. **ECR Repository** for container images
5. **CodeBuild Project** configured with this buildspec
6. **CodeDeploy Application** for ECS
7. **IAM Roles**:
   - `ecsTaskExecutionRole` for ECS tasks
   - CodeBuild service role with ECR and CloudWatch permissions

## Deployment Steps

1. **Push Code**: Commit and push changes to your repository
2. **Build**: CodeBuild automatically triggers and builds the Docker image
3. **Deploy**: CodeDeploy performs blue/green deployment to ECS
4. **Verify**: Check that the application is running and accessible

## Local Development

### Running Locally

1. Install dependencies:
   ```bash
   cd App
   npm install
   ```

2. Start the application:
   ```bash
   npm start
   ```

3. Open http://localhost:80 in your browser

### Docker Build

```bash
docker build -t my-app .
docker run -p 80:80 my-app
```

## Monitoring

- **Application Logs**: Available in CloudWatch Logs (`cicd-logs` log group)
- **ECS Metrics**: Monitor CPU, memory usage in ECS console
- **Load Balancer**: Check ALB metrics and target health
- **CodeDeploy**: Monitor deployment status and rollback if needed

## Security Considerations

- Container runs as non-root user
- Minimal base image (Node.js Alpine)
- Network isolation through awsvpc mode
- IAM roles with least privilege
- No sensitive data in container

## Cost Optimization

- Fargate provides serverless compute (pay only for running tasks)
- Right-sized CPU/memory allocation (256 CPU units, 512 MB RAM)
- Auto-scaling can be configured based on load
- ECR lifecycle policies for image cleanup

## Troubleshooting

### Common Issues

1. **Build Failures**: Check CodeBuild logs for Docker build errors
2. **Deployment Failures**: Verify task definition and service configuration
3. **Application Errors**: Check CloudWatch logs for runtime issues
4. **Load Balancer Issues**: Ensure target group health checks pass

### Logs and Debugging

- **CodeBuild Logs**: Available in CodeBuild console
- **CodeDeploy Logs**: Check deployment events
- **ECS Logs**: Container logs in CloudWatch
- **Application Logs**: Custom logging in the Node.js application

## Contributing

1. Make changes to the application code
2. Test locally using Docker
3. Commit changes and push to trigger CI/CD
4. Monitor deployment in AWS console

## License

This project is licensed under the MIT-0 License. See the LICENSE file for details.

## Resources

- [AWS ECS Documentation](https://docs.aws.amazon.com/ecs/)
- [AWS CodeBuild Documentation](https://docs.aws.amazon.com/codebuild/)
- [AWS CodeDeploy Documentation](https://docs.aws.amazon.com/codedeploy/)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)